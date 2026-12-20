import { afterEach, describe, expect, test, vi } from 'vitest';

vi.mock('../utils/storage-utils', () => ({
	getLocalStorage: vi.fn(async () => ({ port: 1, token: 't' })),
	setLocalStorage: vi.fn(async () => {}),
}));

import { buildNoteContent, frontmatterBlock, HeptabasePartialSaveError, parseTagList, saveToHeptabase } from './api';

// Sample in the format GET /tags returns (same text as `heptabase tag list`).
const page = `Tags:
tag "Reading list" [a7ed713a-810a-4ed3-99e1-de1106c6af49] 1 cards
tag "city pop" [bf6c8176-8bea-4dcb-9e37-abc1ec363359] 0 cards
--- Group "Projects" [898e6ba9-6ec5-41da-a790-2c5ac440ffa1] ---
  tag "日記" [441a2901-8c69-4916-82f3-8f398b09a5d5] 616 cards
  tag "say \\"hi\\"" [133cc0d7-2895-426c-922c-49c6b3dac24c] 1 cards

More top-level tags are available. Showing 1-50 of 129. Call heptabase tag list with offset 50 to list the next page.`;

describe('parseTagList', () => {
	test('reads top-level and grouped tags, skipping group headers', () => {
		expect(parseTagList(page)).toEqual([
			{ id: 'a7ed713a-810a-4ed3-99e1-de1106c6af49', name: 'Reading list' },
			{ id: 'bf6c8176-8bea-4dcb-9e37-abc1ec363359', name: 'city pop' },
			{ id: '441a2901-8c69-4916-82f3-8f398b09a5d5', name: '日記' },
			{ id: '133cc0d7-2895-426c-922c-49c6b3dac24c', name: 'say "hi"' },
		]);
	});

	test('returns nothing for empty content', () => {
		expect(parseTagList('Tags:\n')).toEqual([]);
	});
});

describe('frontmatterBlock', () => {
	test('wraps the YAML, --- lines included, in a yaml code block', () => {
		expect(frontmatterBlock('---\ntitle: "A"\n---\n')).toBe('```yaml\n---\ntitle: "A"\n---\n```\n\n');
	});

	test('returns nothing when there is no frontmatter', () => {
		expect(frontmatterBlock('')).toBe('');
	});

	test('uses a fence longer than any backtick run inside', () => {
		expect(frontmatterBlock('---\na: "```"\n---')).toBe('````yaml\n---\na: "```"\n---\n````\n\n');
	});
});

describe('buildNoteContent', () => {
	test('puts the title first, then the frontmatter, then the body', () => {
		expect(buildNoteContent({ title: 'T', markdown: 'Body', frontmatter: '---\na: 1\n---\n' }))
			.toBe('# T\n\n```yaml\n---\na: 1\n---\n```\n\nBody');
	});
});

describe('saveToHeptabase', () => {
	afterEach(() => vi.unstubAllGlobals());

	const json = (body: unknown, status = 200) =>
		new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

	test('reports a created card whose tagging failed as a partial save', async () => {
		const calls: string[] = [];
		vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
			const { pathname } = new URL(url);
			calls.push(`${init.method} ${pathname}`);
			if (pathname === '/notes') return json({ id: 'card-1', title: 'T' });
			if (pathname === '/whiteboards/wb-1/cards') return json({});
			if (pathname === '/tags') return json({ content: 'Tags:\ntag "Read" [a7ed713a-810a-4ed3-99e1-de1106c6af49] 1 cards' });
			if (pathname === '/operations/addTagToObjects') return json({ error: 'nope' }, 500);
			return json({}, 404);
		}));

		const result = saveToHeptabase({ title: 'T', markdown: 'B', whiteboardIds: ['wb-1'], tagNames: ['Read'] });
		await expect(result).rejects.toBeInstanceOf(HeptabasePartialSaveError);
		await expect(result).rejects.toMatchObject({ failedWhiteboardIds: [], failedTagNames: ['Read'] });
		expect(calls).toContain('POST /whiteboards/wb-1/cards');
	});
});
