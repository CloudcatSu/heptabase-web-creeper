import { describe, expect, test } from 'vitest';
import { parseHTML } from 'linkedom';
import { expandComplexTables } from './table-normalizer';

// The CLI parses with linkedom, which has no table.rows / tr.cells.
const linkedomParser = {
	parseFromString: (html: string) => parseHTML(html).document as unknown as Document,
};

describe('expandComplexTables with linkedom', () => {
	test('expands colspan and rowspan into a plain grid', () => {
		const html = '<table><tr><th colspan="2">A</th><th>B</th></tr>'
			+ '<tr><td rowspan="2">1</td><td>2</td><td>3</td></tr>'
			+ '<tr><td>4</td><td>5</td></tr></table>';
		const out = expandComplexTables(html, linkedomParser);
		expect(out).not.toMatch(/colspan|rowspan/);
		const rows = out.match(/<tr>.*?<\/tr>/g) ?? [];
		expect(rows).toHaveLength(3);
		for (const row of rows) {
			expect(row.match(/<t[dh][ >]/g)).toHaveLength(3);
		}
	});

	test('leaves simple tables untouched', () => {
		const html = '<table><tr><td>1</td></tr></table>';
		expect(expandComplexTables(html, linkedomParser)).toBe(html);
	});
});
