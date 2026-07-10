// Tables with colspan/rowspan make defuddle fall back to raw HTML output,
// which Heptabase renders as literal text (and loses LaTeX in math cells).
// Expanding merged cells into plain grid cells beforehand keeps such tables
// on the markdown-table path, where cell content (including math) converts
// normally.
export function expandComplexTables(html: string): string {
	if (!/<table/i.test(html) || !/colspan|rowspan/i.test(html)) return html;

	const doc = new DOMParser().parseFromString(html, 'text/html');
	let changed = false;

	doc.querySelectorAll('table').forEach(table => {
		if (table.querySelector('table')) return; // nested tables: defuddle flattens these itself
		if (!table.querySelector('[colspan], [rowspan]')) return;
		expandTable(table);
		changed = true;
	});

	return changed ? doc.body.innerHTML : html;
}

function expandTable(table: HTMLTableElement): void {
	const rows = Array.from(table.rows);
	if (rows.length === 0) return;

	// Place each cell into a grid, reserving the slots its colspan/rowspan
	// covers. The origin slot keeps the cell; covered slots become fillers.
	const grid: (HTMLTableCellElement | null | undefined)[][] = [];
	rows.forEach((tr, r) => {
		grid[r] = grid[r] || [];
		let c = 0;
		for (const cell of Array.from(tr.cells)) {
			while (grid[r][c] !== undefined) c++;
			const colspan = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1);
			const rowspan = Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10) || 1);
			for (let i = 0; i < rowspan; i++) {
				const rr = r + i;
				grid[rr] = grid[rr] || [];
				for (let j = 0; j < colspan; j++) {
					grid[rr][c + j] = i === 0 && j === 0 ? cell : null;
				}
			}
			c += colspan;
		}
	});

	const columnCount = Math.max(...grid.map(row => row.length));
	const documentRef = table.ownerDocument;
	const newBody = documentRef.createElement('tbody');
	grid.forEach(gridRow => {
		const tr = documentRef.createElement('tr');
		for (let c = 0; c < columnCount; c++) {
			const cell = gridRow[c];
			if (cell) {
				const clone = cell.cloneNode(true) as HTMLTableCellElement;
				clone.removeAttribute('colspan');
				clone.removeAttribute('rowspan');
				tr.appendChild(clone);
			} else {
				tr.appendChild(documentRef.createElement('td'));
			}
		}
		newBody.appendChild(tr);
	});

	table.textContent = '';
	table.appendChild(newBody);
}
