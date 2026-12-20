import browser from '../utils/browser-polyfill';
import { getLocalStorage, setLocalStorage } from '../utils/storage-utils';

// Talks to the Heptabase desktop app's local HTTP server. The server's port and
// bearer token live in ~/.heptabase/local-server-token, which the browser can't
// read, so we fetch them through a native messaging host (see native-host/).
const NATIVE_HOST_NAME = 'com.firewatersmithy.heptabase_creeper';
const SERVER_INFO_KEY = 'heptabaseServerInfo';

interface ServerInfo {
	port: number;
	token: string;
}

export interface Whiteboard {
	id: string;
	name: string;
	parentWhiteboardId: string | null;
}

export interface Tag {
	id: string;
	name: string;
}

export class HeptabaseConnectionError extends Error {
	constructor(public reason: 'no_host' | 'app_not_running' | 'request_failed', message: string) {
		super(message);
		this.name = 'HeptabaseConnectionError';
	}
}

async function fetchServerInfoFromHost(): Promise<ServerInfo> {
	let response: any;
	try {
		response = await browser.runtime.sendNativeMessage(NATIVE_HOST_NAME, { action: 'getServerInfo' });
	} catch (error) {
		throw new HeptabaseConnectionError('no_host', `Native host unavailable: ${error}`);
	}
	if (!response || response.ok !== true) {
		throw new HeptabaseConnectionError('app_not_running', `Native host error: ${response?.error || 'unknown'}`);
	}
	const info: ServerInfo = { port: response.port, token: response.token };
	await setLocalStorage(SERVER_INFO_KEY, info);
	return info;
}

async function getServerInfo(forceRefresh = false): Promise<ServerInfo> {
	if (!forceRefresh) {
		const cached = await getLocalStorage(SERVER_INFO_KEY);
		if (cached && typeof cached.port === 'number' && typeof cached.token === 'string') {
			return cached;
		}
	}
	return fetchServerInfoFromHost();
}

async function request<T>(
	method: string,
	pathname: string,
	body?: unknown,
	searchParams?: Record<string, string>
): Promise<T> {
	let info = await getServerInfo();
	for (let attempt = 0; attempt < 2; attempt++) {
		const url = new URL(`http://127.0.0.1:${info.port}${pathname}`);
		if (searchParams) {
			Object.entries(searchParams).forEach(([key, value]) => url.searchParams.set(key, value));
		}
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				method,
				headers: {
					'Authorization': `Bearer ${info.token}`,
					...(body !== undefined ? { 'Content-Type': 'application/json' } : {})
				},
				body: body !== undefined ? JSON.stringify(body) : undefined
			});
		} catch (error) {
			// Server not reachable — the app may have restarted on a new port.
			if (attempt === 0) {
				info = await getServerInfo(true);
				continue;
			}
			throw new HeptabaseConnectionError('app_not_running', `Cannot reach Heptabase local server: ${error}`);
		}
		if (response.status === 401 && attempt === 0) {
			// Token rotated (app restart) — refresh once and retry.
			info = await getServerInfo(true);
			continue;
		}
		if (!response.ok) {
			const text = await response.text().catch(() => '');
			throw new HeptabaseConnectionError('request_failed', `${method} ${pathname} → ${response.status} ${text}`);
		}
		return response.json() as Promise<T>;
	}
	throw new HeptabaseConnectionError('request_failed', `${method} ${pathname} failed after retry`);
}

export async function checkConnection(): Promise<boolean> {
	try {
		await request('GET', '/health');
		return true;
	} catch (error) {
		return false;
	}
}

export async function listWhiteboards(): Promise<Whiteboard[]> {
	const pageSize = 100;
	const whiteboards: Whiteboard[] = [];
	let offset = 0;
	let total = Infinity;
	while (offset < total) {
		const page = await request<{ whiteboards: Whiteboard[]; total: number }>(
			'GET', '/whiteboards', undefined,
			{ sortField: 'name', sortDirection: 'ascending', offset: String(offset), limit: String(pageSize) }
		);
		whiteboards.push(...page.whiteboards);
		total = page.total;
		offset += pageSize;
		if (page.whiteboards.length === 0) break;
	}
	return whiteboards;
}

// One `tag "name" [id] N cards` line per tag. Tags inside a tag group are
// indented under a `--- Group "name" [id] ---` header, which is skipped.
const TAG_LINE = /^\s*tag ("(?:[^"\\]|\\.)*") \[([0-9a-f-]{36})\]/;

export function parseTagList(content: string): Tag[] {
	const tags: Tag[] = [];
	for (const line of content.split('\n')) {
		const match = line.match(TAG_LINE);
		if (!match) continue;
		let name: string;
		try {
			name = JSON.parse(match[1]);
		} catch {
			name = match[1].slice(1, -1);
		}
		tags.push({ id: match[2], name });
	}
	return tags;
}

// Heptabase used to return { tags: [...] }. Newer versions return the same
// text the `heptabase tag list` CLI prints, paged over top-level tags
// (max 50 per page), so read every page and parse the lines.
export async function listTags(): Promise<Tag[]> {
	const pageSize = 50;
	const tags: Tag[] = [];
	for (let offset = 0; offset < 10000; offset += pageSize) {
		const page = await request<{ tags?: Tag[]; content?: string }>(
			'GET', '/tags', undefined,
			{ offset: String(offset), limit: String(pageSize) }
		);
		if (Array.isArray(page.tags)) return page.tags;
		const pageTags = parseTagList(page.content ?? '');
		tags.push(...pageTags);
		if (pageTags.length === 0 || !page.content?.includes('More top-level tags')) break;
	}
	return tags;
}

export async function createNote(content: string): Promise<{ id: string; title: string }> {
	return request('POST', '/notes', { content });
}

export async function addCardToWhiteboard(whiteboardId: string, cardId: string): Promise<void> {
	await request('POST', `/whiteboards/${encodeURIComponent(whiteboardId)}/cards`, { cardId });
}

// POST /tags creates a tag (as a tag database) and fails with 409 if the
// name is taken.
async function createTag(name: string): Promise<string> {
	const created = await request<{ tagId: string }>('POST', '/tags', { name });
	return created.tagId;
}

// Maps tag names to IDs, creating the ones that don't exist yet.
async function resolveTagIds(tagNames: string[]): Promise<string[]> {
	const idByName = new Map((await listTags()).map(t => [t.name, t.id]));
	const ids: string[] = [];
	for (const name of tagNames) {
		let id = idByName.get(name);
		if (!id) {
			try {
				id = await createTag(name);
			} catch (error) {
				// Created elsewhere since we listed — look it up again.
				id = (await listTags()).find(t => t.name === name)?.id;
				if (!id) throw error;
			}
			idByName.set(name, id);
		}
		ids.push(id);
	}
	return ids;
}

// Heptabase removed POST /cards/:id/tags (it answers 410) in favour of the
// addTagToObjects operation, which takes a tag ID instead of a name.
export async function addTagToCard(cardId: string, tagId: string): Promise<void> {
	await request('POST', '/operations/addTagToObjects', { tagId, objectIds: [cardId] });
}

export interface SaveOptions {
	title: string;
	markdown: string;
	// YAML frontmatter including its --- lines, or '' for none.
	frontmatter?: string;
	whiteboardIds?: string[];
	tagNames?: string[];
}

// The card was created, but placing it on a whiteboard or tagging it failed.
export class HeptabasePartialSaveError extends Error {
	constructor(
		public card: { id: string; title: string },
		public failedWhiteboardIds: string[],
		public failedTagNames: string[]
	) {
		super(`Card ${card.id} saved, but failed whiteboards [${failedWhiteboardIds.join(', ')}] tags [${failedTagNames.join(', ')}]`);
		this.name = 'HeptabasePartialSaveError';
	}
}

// Heptabase's markdown parser has no footnote support, so [^1] refs and
// "[^1]: text" definitions would show as literal text. Degrade both to
// plain [1] markers instead.
function degradeFootnotes(markdown: string): string {
	return markdown
		.replace(/^\[\^([^\]]+)\]:[ \t]*/gm, '[$1] ')
		.replace(/\[\^([^\]]+)\]/g, '[$1]');
}

// Bare --- lines would turn into horizontal rules (or make the line above a
// heading), so show the frontmatter verbatim in a yaml code block. The fence
// is longer than any backtick run inside it.
export function frontmatterBlock(frontmatter: string): string {
	const yaml = frontmatter.trim();
	if (!yaml) return '';
	const longestRun = Math.max(0, ...(yaml.match(/`+/g) || []).map(run => run.length));
	const fence = '`'.repeat(Math.max(3, longestRun + 1));
	return `${fence}yaml\n${yaml}\n${fence}\n\n`;
}

export function buildNoteContent(options: Pick<SaveOptions, 'title' | 'markdown' | 'frontmatter'>): string {
	// The first "# heading" line becomes the card title.
	return `# ${options.title}\n\n${frontmatterBlock(options.frontmatter || '')}${degradeFootnotes(options.markdown)}`;
}

export async function saveToHeptabase(options: SaveOptions): Promise<{ id: string; title: string }> {
	const note = await createNote(buildNoteContent(options));

	// The card exists from here on, so try every remaining step and report
	// what failed instead of stopping at the first error.
	const failedWhiteboardIds: string[] = [];
	for (const whiteboardId of options.whiteboardIds || []) {
		try {
			await addCardToWhiteboard(whiteboardId, note.id);
		} catch (error) {
			console.error('Failed to add card to whiteboard', whiteboardId, error);
			failedWhiteboardIds.push(whiteboardId);
		}
	}

	const failedTagNames: string[] = [];
	const tagNames = options.tagNames || [];
	if (tagNames.length) {
		let tagIds: string[] | null = null;
		try {
			tagIds = await resolveTagIds(tagNames);
		} catch (error) {
			console.error('Failed to look up or create tags', error);
			failedTagNames.push(...tagNames);
		}
		for (const [i, tagId] of (tagIds || []).entries()) {
			try {
				await addTagToCard(note.id, tagId);
			} catch (error) {
				console.error('Failed to tag card', tagNames[i], error);
				failedTagNames.push(tagNames[i]);
			}
		}
	}

	if (failedWhiteboardIds.length || failedTagNames.length) {
		throw new HeptabasePartialSaveError(note, failedWhiteboardIds, failedTagNames);
	}
	return note;
}
