<?php
/**
 * How dates are written: "Dec 24 – 28", "Thu, Dec 24" or "Tomorrow", in the
 * site's language.
 *
 * The browser writes them the same way (src/shared/format.js), with the month
 * and day names it gets from here. Change both together; the tests compare them.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Returns the date formats to choose from.
 *
 * @return string[] PHP date formats.
 */
function dodd_get_date_formats() {
	return array( 'M j', 'D, M j', 'F j', 'l, F j', 'j M', 'D, j M', 'j F', 'l, j F' );
}

/**
 * Returns a date format from the list, or the first one.
 *
 * @param mixed $format Saved format.
 * @return string Date format.
 */
function dodd_get_date_format( $format ) {
	$formats = dodd_get_date_formats();

	return in_array( $format, $formats, true ) ? $format : $formats[0];
}

/**
 * Returns the month and day names and the words used in dates.
 *
 * The full month names are taken from complete dates, because some languages
 * write a month differently next to a day.
 *
 * @return array Names and words.
 */
function dodd_get_date_words() {
	global $wp_locale;

	$utc   = new DateTimeZone( 'UTC' );
	$words = array(
		'F'        => array(),
		'M'        => array(),
		'l'        => array(),
		'D'        => array(),
		'today'    => _x( 'today', 'delivery date inside a sentence', 'designorbital-delivery-dates' ),
		'tomorrow' => _x( 'tomorrow', 'delivery date inside a sentence', 'designorbital-delivery-dates' ),
		'Today'    => _x( 'Today', 'delivery date on its own', 'designorbital-delivery-dates' ),
		'Tomorrow' => _x( 'Tomorrow', 'delivery date on its own', 'designorbital-delivery-dates' ),
		/* translators: 1: first date, 2: last date. The space before the dash is a non-breaking one. */
		'range'    => _x( '%1$s – %2$s', 'range of two dates', 'designorbital-delivery-dates' ),
	);

	for ( $month = 1; $month <= 12; $month++ ) {
		$time         = gmmktime( 0, 0, 0, $month, 10, 2026 );
		$words['F'][] = preg_replace( '/^\s*10\s*/u', '', (string) wp_date( 'j F', $time, $utc ) );
		$words['M'][] = $wp_locale->get_month_abbrev( $wp_locale->get_month( $month ) );
	}

	for ( $day = 0; $day <= 6; $day++ ) {
		$name         = $wp_locale->get_weekday( $day );
		$words['l'][] = $name;
		$words['D'][] = $wp_locale->get_weekday_abbrev( $name );
	}

	return $words;
}

/**
 * Writes one date.
 *
 * @param string $date   Date as Y-m-d.
 * @param string $format Letters j, D, l, M and F; everything else is kept.
 * @param array  $words  Names, see dodd_get_date_words().
 * @return string Text.
 */
function dodd_write_date( $date, $format, $words ) {
	$day   = new DateTimeImmutable( $date, new DateTimeZone( 'UTC' ) );
	$parts = array(
		'j' => $day->format( 'j' ),
		'D' => $words['D'][ (int) $day->format( 'w' ) ],
		'l' => $words['l'][ (int) $day->format( 'w' ) ],
		'M' => $words['M'][ (int) $day->format( 'n' ) - 1 ],
		'F' => $words['F'][ (int) $day->format( 'n' ) - 1 ],
	);

	// strtr() never replaces inside a name it has just written.
	return strtr( $format, $parts );
}

/**
 * Writes a date or a range of dates.
 *
 * @param string $from    First date as Y-m-d.
 * @param string $to      Last date as Y-m-d.
 * @param string $today   Today as Y-m-d.
 * @param array  $options `format`, `relative` (write Today and Tomorrow) and
 *                        `inSentence` (text comes before the date).
 * @param array  $words   Names, see dodd_get_date_words().
 * @return string Text.
 */
function dodd_write_dates( $from, $to, $today, $options, $words ) {
	$format = $options['format'];

	if ( $from === $to ) {
		$tomorrow = ( new DateTimeImmutable( $today, new DateTimeZone( 'UTC' ) ) )->modify( '+1 day' )->format( 'Y-m-d' );

		if ( $options['relative'] && $from === $today ) {
			return $words[ $options['inSentence'] ? 'today' : 'Today' ];
		}
		if ( $options['relative'] && $from === $tomorrow ) {
			return $words[ $options['inSentence'] ? 'tomorrow' : 'Tomorrow' ];
		}

		return dodd_write_date( $from, $format, $words );
	}

	$first = $format;
	$last  = $format;

	// The month once, when it is the same: "Dec 24 – 28" or "24 – 28 Dec".
	if ( substr( $from, 0, 7 ) === substr( $to, 0, 7 ) ) {
		if ( 'M j' === $format || 'F j' === $format ) {
			$last = 'j';
		} elseif ( 'j M' === $format || 'j F' === $format ) {
			$first = 'j';
		}
	}

	return strtr(
		$words['range'],
		array(
			'%1$s' => dodd_write_date( $from, $first, $words ),
			'%2$s' => dodd_write_date( $to, $last, $words ),
		)
	);
}

/**
 * Returns the text of one Delivery Date block.
 *
 * @param array|null $estimate Result of dodd_calculate_estimate().
 * @param string     $today    Today as Y-m-d.
 * @param array      $options  `type` (delivery, ships or order), `range`,
 *                             `format`, `relative` and `inSentence`.
 * @param array      $words    Names, see dodd_get_date_words().
 * @return string Text, empty without an estimate.
 */
function dodd_get_date_text( $estimate, $today, $options, $words ) {
	if ( ! $estimate ) {
		return '';
	}

	if ( 'order' === $options['type'] ) {
		return dodd_write_dates( $today, $today, $today, $options, $words );
	}
	if ( 'ships' === $options['type'] ) {
		return dodd_write_dates( $estimate['ships'], $estimate['ships'], $today, $options, $words );
	}

	// One date is the last one: the promise that is easiest to keep.
	return dodd_write_dates( $options['range'] ? $estimate['from'] : $estimate['to'], $estimate['to'], $today, $options, $words );
}
