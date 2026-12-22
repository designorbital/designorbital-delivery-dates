/**
 * The estimate in the editor. The data comes from PHP (includes/editor.php).
 */

/**
 * Internal dependencies
 */
import { calculateEstimate, getNow } from './estimate';
import { getDateText, writeDates } from './format';

/**
 * Returns the text of a date for an order placed now.
 *
 * @param {Object} options  Options of getDateText().
 * @param {Object} calendar Shop calendar; the saved one by default.
 * @return {string} Text, empty without an estimate.
 */
export function getCurrentText(
	options,
	calendar = window.doddEditor.calendar
) {
	const { timezone, offset, words } = window.doddEditor;
	const now = getNow( timezone, offset );

	return getDateText(
		calculateEstimate( calendar, now ),
		now.date,
		options,
		words
	);
}

/**
 * Returns the date formats as choices, written with an example date.
 *
 * @return {{value: string, label: string}[]} Choices.
 */
export function getFormatOptions() {
	const { formats, words } = window.doddEditor;
	const example = '2026-12-24';

	return formats.map( ( format ) => ( {
		value: format,
		label: writeDates( example, example, example, { format }, words ),
	} ) );
}
