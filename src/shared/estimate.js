/**
 * The date calculation in the browser, so a cached page never shows an old
 * date. The same rules run in PHP (includes/estimate.php), which renders the
 * first view. Change both together; the tests compare them. No WordPress
 * packages here: this runs on the front end too.
 */

const DAY = 86400000;
const SEARCH_LIMIT = 730;

const toDate = ( time ) => new Date( time ).toISOString().slice( 0, 10 );

/**
 * Returns the current date and time in the shop's time zone.
 *
 * @param {string} timezone Time zone name, such as Europe/London, or empty.
 * @param {number} offset   Hours from UTC, used when there is no name.
 * @param {Date}   moment   Moment to read; now by default.
 * @return {{date: string, time: string}} Date as Y-m-d and time as H:i.
 */
export function getNow( timezone, offset, moment = new Date() ) {
	if ( timezone ) {
		try {
			const parts = Object.fromEntries(
				new Intl.DateTimeFormat( 'en-US', {
					timeZone: timezone,
					year: 'numeric',
					month: '2-digit',
					day: '2-digit',
					hour: '2-digit',
					minute: '2-digit',
					hourCycle: 'h23',
				} )
					.formatToParts( moment )
					.map( ( part ) => [ part.type, part.value ] )
			);

			return {
				date: `${ parts.year }-${ parts.month }-${ parts.day }`,
				time: `${ parts.hour }:${ parts.minute }`,
			};
		} catch {
			// An unknown time zone name: use the offset below.
		}
	}

	const local = new Date(
		moment.getTime() + ( Number( offset ) || 0 ) * 3600000
	).toISOString();

	return { date: local.slice( 0, 10 ), time: local.slice( 11, 16 ) };
}

/**
 * Whether a day is one of the weekdays and not a holiday.
 *
 * @param {number}   day      Day, as UTC milliseconds.
 * @param {number[]} weekdays Weekdays, 0 (Sunday) to 6.
 * @param {Object[]} holidays Holidays, each with `from` and `to`.
 * @return {boolean} Whether the day counts.
 */
function isOpenDay( day, weekdays, holidays ) {
	if ( ! weekdays.includes( new Date( day ).getUTCDay() ) ) {
		return false;
	}

	const date = toDate( day );

	return ! holidays.some( ( { from, to } ) => date >= from && date <= to );
}

/**
 * Moves a number of open days forward. With 0 it stays on the day itself when
 * that is open, or goes to the next open one.
 *
 * @param {number}   day      Start, as UTC milliseconds.
 * @param {number}   count    Open days to move.
 * @param {number[]} weekdays Weekdays that count.
 * @param {Object[]} holidays Holidays.
 * @return {?number} The day, or null when there is none.
 */
function addOpenDays( day, count, weekdays, holidays ) {
	if ( count === 0 && isOpenDay( day, weekdays, holidays ) ) {
		return day;
	}

	let left = Math.max( 1, count );

	for ( let step = 1; step <= SEARCH_LIMIT; step++ ) {
		const next = day + step * DAY;

		if ( isOpenDay( next, weekdays, holidays ) && --left === 0 ) {
			return next;
		}
	}

	return null;
}

/**
 * Works out the delivery dates of an order placed at a moment.
 *
 * @param {Object} calendar Shop calendar.
 * @param {Object} now      Result of getNow().
 * @return {?{ships: string, from: string, to: string}} Dates as Y-m-d, or
 *                                                      null when the calendar
 *                                                      has no such days.
 */
export function calculateEstimate( calendar, now ) {
	const { workingDays, deliveryDays, holidays, cutOff } = calendar;
	const today = Date.parse( `${ now.date }T00:00:00Z` );
	const isLate = cutOff !== '' && now.time >= cutOff;

	// After the cut-off, today no longer counts; a closed day never does.
	const start = addOpenDays(
		today,
		isLate && isOpenDay( today, workingDays, holidays ) ? 1 : 0,
		workingDays,
		holidays
	);
	const ships =
		start === null
			? null
			: addOpenDays(
					start,
					calendar.preparationDays,
					workingDays,
					holidays
				);

	if ( ships === null ) {
		return null;
	}

	const from = addOpenDays(
		ships,
		calendar.transitMin,
		deliveryDays,
		holidays
	);
	const to = addOpenDays(
		ships,
		calendar.transitMax,
		deliveryDays,
		holidays
	);

	return from === null || to === null
		? null
		: { ships: toDate( ships ), from: toDate( from ), to: toDate( to ) };
}
