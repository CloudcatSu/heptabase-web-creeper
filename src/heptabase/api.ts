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

export async function listTags(): Promise<Tag[]> {
	const result = await request<{ tags: Tag[] }>('GET', '/tags');
	return result.tags;
}

export async function createNote(content: string): Promise<{ id: string; title: string }> {
	return request('POST', '/notes', { content });
}

export async function addCardToWhiteboard(whiteboardId: string, cardId: string): Promise<void> {
	await request('POST', `/whiteboards/${encodeURIComponent(whiteboardId)}/cards`, { cardId });
}

export async function addTagToCard(cardId: string, tagName: string): Promise<void> {
	await request('POST', `/cards/${encodeURIComponent(cardId)}/tags`, { tagName });
}

// Creating a tag that already exists fails with 409 — that's fine, we just
// need it to exist before attaching it to the card.
export async function ensureTagExists(tagName: string): Promise<void> {
	try {
		await request('POST', '/tags', { name: tagName });
	} catch (error) {
		if (error instanceof HeptabaseConnectionError && error.reason === 'request_failed') return;
		throw error;
	}
}

export interface SaveOptions {
	title: string;
	markdown: string;
	whiteboardIds?: string[];
	tagNames?: string[];
}

// Heptabase's markdown parser has no footnote support, so [^1] refs and
// "[^1]: text" definitions would show as literal text. Degrade both to
// plain [1] markers instead.
function degradeFootnotes(markdown: string): string {
	return markdown
		.replace(/^\[\^([^\]]+)\]:[ \t]*/gm, '[$1] ')
		.replace(/\[\^([^\]]+)\]/g, '[$1]');
}

export async function saveToHeptabase(options: SaveOptions): Promise<{ id: string; title: string }> {
	// The first "# heading" line becomes the card title.
	const content = `# ${options.title}\n\n${degradeFootnotes(options.markdown)}`;
	const note = await createNote(content);
	for (const whiteboardId of options.whiteboardIds || []) {
		await addCardToWhiteboard(whiteboardId, note.id);
	}
	for (const tagName of options.tagNames || []) {
		await ensureTagExists(tagName);
		await addTagToCard(note.id, tagName);
	}
	return note;
}
