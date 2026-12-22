/**
 * How dates are written in the browser: "Dec 24 – 28" or "Tomorrow". The same
 * rules run in PHP (includes/format.php), which also gives the month and day
 * names in the site's language. Change both together; the tests compare them.
 */

const toDay = ( date ) => new Date( `${ date }T00:00:00Z` );

/**
 * Writes one date.
 *
 * @param {string} date   Date as Y-m-d.
 * @param {string} format Letters j, D, l, M and F; everything else is kept.
 * @param {Object} words  Names from PHP.
 * @return {string} Text.
 */
function writeDate( date, format, words ) {
	const day = toDay( date );
	const parts = {
		j: day.getUTCDate(),
		D: words.D[ day.getUTCDay() ],
		l: words.l[ day.getUTCDay() ],
		M: words.M[ day.getUTCMonth() ],
		F: words.F[ day.getUTCMonth() ],
	};

	return format.replace( /[jDlMF]/g, ( letter ) => parts[ letter ] );
}

/**
 * Writes a date or a range of dates.
 *
 * @param {string} from    First date as Y-m-d.
 * @param {string} to      Last date as Y-m-d.
 * @param {string} today   Today as Y-m-d.
 * @param {Object} options `format`, `relative` and `inSentence`.
 * @param {Object} words   Names from PHP.
 * @return {string} Text.
 */
export function writeDates( from, to, today, options, words ) {
	const { format, relative, inSentence } = options;

	if ( from === to ) {
		const tomorrow = new Date( toDay( today ).getTime() + 86400000 )
			.toISOString()
			.slice( 0, 10 );

		if ( relative && from === today ) {
			return words[ inSentence ? 'today' : 'Today' ];
		}
		if ( relative && from === tomorrow ) {
			return words[ inSentence ? 'tomorrow' : 'Tomorrow' ];
		}

		return writeDate( from, format, words );
	}

	let first = format;
	let last = format;

	// The month once, when it is the same: "Dec 24 – 28" or "24 – 28 Dec".
	if ( from.slice( 0, 7 ) === to.slice( 0, 7 ) ) {
		if ( format === 'M j' || format === 'F j' ) {
			last = 'j';
		} else if ( format === 'j M' || format === 'j F' ) {
			first = 'j';
		}
	}

	return words.range.replace( /%([12])\$s/g, ( match, position ) =>
		position === '1'
			? writeDate( from, first, words )
			: writeDate( to, last, words )
	);
}

/**
 * Returns the text of one Delivery Date block.
 *
 * @param {?Object} estimate Result of calculateEstimate().
 * @param {string}  today    Today as Y-m-d.
 * @param {Object}  options  `type` (delivery, ships or order), `range`,
 *                           `format`, `relative` and `inSentence`.
 * @param {Object}  words    Names from PHP.
 * @return {string} Text, empty without an estimate.
 */
export function getDateText( estimate, today, options, words ) {
	if ( ! estimate ) {
		return '';
	}

	const { ships, from, to } = estimate;

	if ( options.type === 'order' ) {
		return writeDates( today, today, today, options, words );
	}
	if ( options.type === 'ships' ) {
		return writeDates( ships, ships, today, options, words );
	}

	// One date is the last one: the promise that is easiest to keep.
	return writeDates( options.range ? from : to, to, today, options, words );
}
