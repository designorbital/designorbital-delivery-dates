/**
 * Front end: works the dates out again in the browser, so a cached page never
 * shows an old one, and once a minute, so the cut-off time counts.
 */

/**
 * WordPress dependencies
 */
import { getContext, store } from '@wordpress/interactivity';

/**
 * Internal dependencies
 */
import { calculateEstimate, getNow } from '../shared/estimate';
import { getDateText } from '../shared/format';

const { state } = store( 'dodd', {
	state: {
		now: 0,
		get today() {
			return getNow(
				state.timezone,
				state.offset,
				new Date( state.now )
			);
		},
	},
	callbacks: {
		/**
		 * Starts the page's one clock.
		 */
		startClock() {
			if ( state.now ) {
				return;
			}
			state.now = Date.now();
			setInterval( () => {
				state.now = Date.now();
			}, 60000 );
		},
		/**
		 * Hides an estimate that no longer has a date.
		 */
		syncEstimate() {
			if ( state.now ) {
				getContext().isHidden = ! calculateEstimate(
					state.calendar,
					state.today
				);
			}
		},
		/**
		 * Writes one date.
		 */
		syncDate() {
			if ( state.now ) {
				const context = getContext();
				context.text = getDateText(
					calculateEstimate( state.calendar, state.today ),
					state.today.date,
					context.options,
					state.words
				);
			}
		},
	},
} );
