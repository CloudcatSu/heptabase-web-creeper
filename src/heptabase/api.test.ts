import { describe, expect, test } from 'vitest';
import { parseTagList } from './api';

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
