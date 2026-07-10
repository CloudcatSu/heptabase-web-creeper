// Compact multi-select: a one-line control showing selected items as
// removable chips; clicking opens a panel with a search box and option list.
// The panel opens upward because the controls sit at the popup's footer.

export interface MultiSelectOption {
	id: string;
	name: string;
}

export interface MultiSelectConfig {
	container: HTMLElement;
	placeholder: string;
	searchPlaceholder: string;
	options: MultiSelectOption[];
	selected: string[];
	allowCreate?: boolean;
	createLabel?: string; // e.g. "建立標籤"
	onChange: (selectedIds: string[]) => void;
}

export class MultiSelect {
	private config: MultiSelectConfig;
	private options: MultiSelectOption[];
	private selected: string[];
	private root: HTMLElement;
	private chipsEl!: HTMLElement;
	private panelEl!: HTMLElement;
	private searchEl!: HTMLInputElement;
	private optionsEl!: HTMLElement;

	constructor(config: MultiSelectConfig) {
		this.config = config;
		this.options = [...config.options];
		this.selected = config.selected.filter(id => this.options.some(o => o.id === id) || config.allowCreate);
		this.root = this.render();
		config.container.appendChild(this.root);
		document.addEventListener('click', (e) => {
			if (!this.root.contains(e.target as Node)) this.closePanel();
		});
	}

	getSelected(): string[] {
		return [...this.selected];
	}

	private render(): HTMLElement {
		const root = document.createElement('div');
		root.className = 'hb-multi-select';

		const control = document.createElement('div');
		control.className = 'hb-ms-control';
		control.tabIndex = 0;
		this.chipsEl = document.createElement('div');
		this.chipsEl.className = 'hb-ms-chips';
		control.appendChild(this.chipsEl);
		const chevron = document.createElement('span');
		chevron.className = 'hb-ms-chevron';
		chevron.textContent = '▾';
		control.appendChild(chevron);
		control.addEventListener('click', (e) => {
			if ((e.target as HTMLElement).classList.contains('hb-ms-chip-x')) return;
			this.togglePanel();
		});
		root.appendChild(control);

		this.panelEl = document.createElement('div');
		this.panelEl.className = 'hb-ms-panel';
		this.panelEl.style.display = 'none';
		this.searchEl = document.createElement('input');
		this.searchEl.type = 'text';
		this.searchEl.className = 'hb-ms-search';
		this.searchEl.placeholder = this.config.searchPlaceholder;
		this.searchEl.addEventListener('input', () => this.renderOptions());
		this.searchEl.addEventListener('keydown', (e) => {
			if (e.key === 'Escape') this.closePanel();
			if (e.key === 'Enter') {
				e.preventDefault();
				const first = this.optionsEl.querySelector('.hb-ms-option, .hb-ms-create') as HTMLElement | null;
				first?.click();
			}
		});
		this.panelEl.appendChild(this.searchEl);
		this.optionsEl = document.createElement('div');
		this.optionsEl.className = 'hb-ms-options';
		this.panelEl.appendChild(this.optionsEl);
		root.appendChild(this.panelEl);

		this.renderChips();
		return root;
	}

	private togglePanel(): void {
		if (this.panelEl.style.display === 'none') {
			this.panelEl.style.display = 'block';
			this.searchEl.value = '';
			this.renderOptions();
			this.searchEl.focus();
		} else {
			this.closePanel();
		}
	}

	private closePanel(): void {
		this.panelEl.style.display = 'none';
	}

	private renderChips(): void {
		this.chipsEl.textContent = '';
		if (this.selected.length === 0) {
			const placeholder = document.createElement('span');
			placeholder.className = 'hb-ms-placeholder';
			placeholder.textContent = this.config.placeholder;
			this.chipsEl.appendChild(placeholder);
			return;
		}
		for (const id of this.selected) {
			const option = this.options.find(o => o.id === id);
			const chip = document.createElement('span');
			chip.className = 'hb-ms-chip';
			chip.textContent = option ? option.name : id;
			const x = document.createElement('span');
			x.className = 'hb-ms-chip-x';
			x.textContent = '×';
			x.addEventListener('click', (e) => {
				e.stopPropagation();
				this.toggle(id);
			});
			chip.appendChild(x);
			this.chipsEl.appendChild(chip);
		}
	}

	private renderOptions(): void {
		const query = this.searchEl.value.trim().toLowerCase();
		this.optionsEl.textContent = '';
		const matches = this.options.filter(o => !query || o.name.toLowerCase().includes(query));
		for (const option of matches.slice(0, 200)) {
			const row = document.createElement('div');
			row.className = 'hb-ms-option' + (this.selected.includes(option.id) ? ' is-selected' : '');
			const check = document.createElement('span');
			check.className = 'hb-ms-check';
			check.textContent = this.selected.includes(option.id) ? '✓' : '';
			row.appendChild(check);
			const label = document.createElement('span');
			label.textContent = option.name;
			row.appendChild(label);
			row.addEventListener('click', () => {
				this.toggle(option.id);
				this.renderOptions();
			});
			this.optionsEl.appendChild(row);
		}
		const exactMatch = this.options.some(o => o.name.toLowerCase() === query);
		if (this.config.allowCreate && query && !exactMatch) {
			const create = document.createElement('div');
			create.className = 'hb-ms-create';
			create.textContent = `＋ ${this.config.createLabel || 'Create'} 「${this.searchEl.value.trim()}」`;
			create.addEventListener('click', () => {
				const name = this.searchEl.value.trim();
				const newOption = { id: name, name };
				this.options.push(newOption);
				this.toggle(newOption.id);
				this.searchEl.value = '';
				this.renderOptions();
			});
			this.optionsEl.appendChild(create);
		}
	}

	private toggle(id: string): void {
		if (this.selected.includes(id)) {
			this.selected = this.selected.filter(s => s !== id);
		} else {
			this.selected.push(id);
		}
		this.renderChips();
		this.config.onChange(this.getSelected());
	}
}
