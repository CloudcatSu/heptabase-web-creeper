// @vitest-environment jsdom
// Heptabase Web Creeper removed the note content and note location fields
// (full-page capture is enforced), so only the remaining template fields
// are covered here.
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { addPropertyToEditor, initializeTemplateValidation } from './template-ui';
import { createTemplateEditor, destroyTemplateEditors } from '../utils/template-editor';

beforeEach(() => {
	vi.useFakeTimers();
	document.body.innerHTML = `<div id="template-editor"><form id="template-settings-form">
		<input id="note-name-format">
		<textarea id="prompt-context"></textarea>
		<div id="template-properties"></div>
	</form></div>`;
	initializeTemplateValidation();
});

afterEach(() => {
	destroyTemplateEditors(document.body);
	document.body.replaceChildren();
	vi.runOnlyPendingTimers();
	vi.useRealTimers();
});

it.each(['note-name-format', 'prompt-context'])('validates %s only on blur', (id) => {
	const field = document.getElementById(id) as HTMLInputElement;
	field.value = '{{}}';
	field.dispatchEvent(new Event('input'));
	vi.advanceTimersByTime(1000);
	expect(document.getElementById(`${id}-validation`)).toBeNull();
	field.dispatchEvent(new Event('blur'));
	expect(document.getElementById(`${id}-validation`)?.classList.contains('invalid')).toBe(true);
	field.value = '{{title}}';
	field.dispatchEvent(new Event('input'));
	vi.advanceTimersByTime(1000);
	expect(document.getElementById(`${id}-validation`)?.classList.contains('invalid')).toBe(true);
	field.dispatchEvent(new Event('blur'));
	expect(document.getElementById(`${id}-validation`)?.style.display).toBe('none');
});

it('validates property values below their row only on blur', () => {
	const row = addPropertyToEditor('description', '', 'description');
	const field = row.querySelector('.property-value') as HTMLInputElement;
	const view = createTemplateEditor(field);
	view.dispatch({ changes: { from: 0, insert: '{{}}' } });
	vi.advanceTimersByTime(1000);
	expect(row.querySelector('.template-validation')).toBeNull();
	view.contentDOM.dispatchEvent(new FocusEvent('blur'));
	expect(row.lastElementChild?.classList.contains('invalid')).toBe(true);
	view.dispatch({ changes: { from: 2, insert: 'title' } });
	vi.advanceTimersByTime(1000);
	expect(row.lastElementChild?.classList.contains('invalid')).toBe(true);
	view.contentDOM.dispatchEvent(new FocusEvent('blur'));
	expect((row.lastElementChild as HTMLElement).style.display).toBe('none');
	row.querySelector<HTMLButtonElement>('.remove-property-btn')!.click();
	vi.advanceTimersByTime(300);
	expect(document.querySelector('.template-validation')).toBeNull();
});
