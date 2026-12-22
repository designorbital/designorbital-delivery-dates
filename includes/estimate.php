<?php
/**
 * The date calculation: from the shop's calendar and a moment in time to the
 * first and last delivery date.
 *
 * An order counts from today when the shop works today and the cut-off time
 * has not passed, otherwise from the next working day. Preparing takes a
 * number of working days; the carrier then takes a number of delivery days.
 * Holidays are neither.
 *
 * Dates are plain days (2026-12-24) counted in UTC, so a change of the clocks
 * can never move them. Only "now" is read in the shop's time zone.
 *
 * The same rules run in the browser (src/shared/estimate.js), which keeps
 * cached pages right. Change both together; the tests compare them.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Furthest a date is searched, in days. Reached only by a calendar without
 * enough open days, which then gives no estimate.
 */
define( 'DODD_SEARCH_LIMIT', 730 );

/**
 * Whether a day is one of the weekdays and not a holiday.
 *
 * @param DateTimeImmutable $day      Day.
 * @param int[]             $weekdays Weekdays, 0 (Sunday) to 6.
 * @param array             $holidays Holidays, each with `from` and `to`.
 * @return bool Whether the day counts.
 */
function dodd_is_open_day( $day, $weekdays, $holidays ) {
	if ( ! in_array( (int) $day->format( 'w' ), $weekdays, true ) ) {
		return false;
	}

	$date = $day->format( 'Y-m-d' );

	foreach ( $holidays as $holiday ) {
		if ( $date >= $holiday['from'] && $date <= $holiday['to'] ) {
			return false;
		}
	}

	return true;
}

/**
 * Moves a number of open days forward. With 0 it stays on the day itself when
 * that is open, or goes to the next open one.
 *
 * @param DateTimeImmutable $day      Start.
 * @param int               $count    Open days to move.
 * @param int[]             $weekdays Weekdays that count.
 * @param array             $holidays Holidays.
 * @return DateTimeImmutable|null The day, or null when there is none.
 */
function dodd_add_open_days( $day, $count, $weekdays, $holidays ) {
	if ( 0 === $count && dodd_is_open_day( $day, $weekdays, $holidays ) ) {
		return $day;
	}

	$left = max( 1, $count );

	for ( $step = 0; $step < DODD_SEARCH_LIMIT; $step++ ) {
		$day = $day->modify( '+1 day' );

		if ( dodd_is_open_day( $day, $weekdays, $holidays ) ) {
			--$left;

			if ( 0 === $left ) {
				return $day;
			}
		}
	}

	return null;
}

/**
 * Works out the delivery dates of an order placed at a moment.
 *
 * @param array             $calendar Shop calendar, see dodd_sanitize_calendar().
 * @param DateTimeInterface $now      Moment, in the shop's time zone.
 * @return array|null `ships`, `from` and `to` as Y-m-d, or null when the
 *                    calendar has no such days.
 */
function dodd_calculate_estimate( $calendar, $now ) {
	$working  = $calendar['workingDays'];
	$delivery = $calendar['deliveryDays'];
	$holidays = $calendar['holidays'];
	$today    = new DateTimeImmutable( $now->format( 'Y-m-d' ), new DateTimeZone( 'UTC' ) );
	$is_late  = '' !== $calendar['cutOff'] && $now->format( 'H:i' ) >= $calendar['cutOff'];

	// After the cut-off, today no longer counts; a closed day never does.
	$start = $is_late && dodd_is_open_day( $today, $working, $holidays )
		? dodd_add_open_days( $today, 1, $working, $holidays )
		: dodd_add_open_days( $today, 0, $working, $holidays );

	$ships = $start ? dodd_add_open_days( $start, $calendar['preparationDays'], $working, $holidays ) : null;
	$from  = $ships ? dodd_add_open_days( $ships, $calendar['transitMin'], $delivery, $holidays ) : null;
	$to    = $ships ? dodd_add_open_days( $ships, $calendar['transitMax'], $delivery, $holidays ) : null;

	if ( ! $from || ! $to ) {
		return null;
	}

	return array(
		'ships' => $ships->format( 'Y-m-d' ),
		'from'  => $from->format( 'Y-m-d' ),
		'to'    => $to->format( 'Y-m-d' ),
	);
}
