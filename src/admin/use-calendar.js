/**
 * The shop's calendar: the saved one with the changes made on the page. The
 * changes live in WordPress's data store, so they survive a change of screen.
 */

/**
 * WordPress dependencies
 */
import { store as coreStore, useEntityProp } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';

/**
 * Returns the calendar and its state.
 *
 * @return {Object} `calendar`, `setCalendar`, `hasEdits`, `isSaving`, `hasFailed`.
 */
export default function useCalendar() {
	const [ calendar, setCalendar ] = useEntityProp(
		'root',
		'site',
		'dodd_calendar'
	);
	const state = useSelect( ( select ) => {
		const store = select( coreStore );

		return {
			hasEdits: store.hasEditsForEntityRecord( 'root', 'site' ),
			isSaving: store.isSavingEntityRecord( 'root', 'site' ),
			hasFailed: store.hasResolutionFailed( 'getEntityRecord', [
				'root',
				'site',
			] ),
		};
	}, [] );

	return { calendar, setCalendar, ...state };
}
