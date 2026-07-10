#!/usr/bin/env node
// Native messaging host for Heptabase Web Creeper.
// Reads ~/.heptabase/local-server-token and returns { port, token } so the
// extension can talk to the Heptabase desktop app's local HTTP server.
// Protocol: Chrome native messaging (4-byte LE length prefix + JSON, stdio).

const fs = require('fs');
const path = require('path');
const os = require('os');

const TOKEN_FILE = path.join(os.homedir(), '.heptabase', 'local-server-token');

function readServerInfo() {
	let raw;
	try {
		raw = fs.readFileSync(TOKEN_FILE, 'utf8');
	} catch (error) {
		return { ok: false, error: 'token_file_not_found' };
	}
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch (error) {
		return { ok: false, error: 'token_file_invalid' };
	}
	if (typeof parsed.token !== 'string' || typeof parsed.port !== 'number') {
		return { ok: false, error: 'token_file_invalid' };
	}
	return { ok: true, port: parsed.port, token: parsed.token };
}

function sendMessage(message) {
	const json = Buffer.from(JSON.stringify(message), 'utf8');
	const header = Buffer.alloc(4);
	header.writeUInt32LE(json.length, 0);
	process.stdout.write(Buffer.concat([header, json]));
}

let buffer = Buffer.alloc(0);

process.stdin.on('data', (chunk) => {
	buffer = Buffer.concat([buffer, chunk]);
	while (buffer.length >= 4) {
		const length = buffer.readUInt32LE(0);
		if (buffer.length < 4 + length) return;
		const payload = buffer.subarray(4, 4 + length);
		buffer = buffer.subarray(4 + length);
		let request;
		try {
			request = JSON.parse(payload.toString('utf8'));
		} catch (error) {
			sendMessage({ ok: false, error: 'bad_request' });
			continue;
		}
		if (request && request.action === 'getServerInfo') {
			sendMessage(readServerInfo());
		} else if (request && request.action === 'ping') {
			sendMessage({ ok: true, pong: true });
		} else {
			sendMessage({ ok: false, error: 'unknown_action' });
		}
	}
});

process.stdin.on('end', () => process.exit(0));
