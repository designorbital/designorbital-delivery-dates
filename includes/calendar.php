<?php
/**
 * The shop's calendar: one site setting that every estimate is made from.
 *
 * Stored in the `dodd_calendar` option and shown in the REST API
 * (/wp/v2/settings) to users who may change settings. The time zone is
 * WordPress's own (Settings → General).
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Most preparation or delivery days, and most holidays, that can be set.
 */
define( 'DODD_MAX_DAYS', 90 );
define( 'DODD_MAX_HOLIDAYS', 100 );

/**
 * Returns the calendar a new shop starts with.
 *
 * @return array Calendar.
 */
function dodd_get_default_calendar() {
	return array(
		'workingDays'     => array( 1, 2, 3, 4, 5 ),
		'cutOff'          => '14:00',
		'preparationDays' => 1,
		'transitMin'      => 2,
		'transitMax'      => 4,
		'deliveryDays'    => array( 1, 2, 3, 4, 5 ),
		'holidays'        => array(),
	);
}

/**
 * Returns the JSON schema of the calendar, used by the REST API to check it.
 *
 * @return array Schema.
 */
function dodd_get_calendar_schema() {
	$weekdays = array(
		'type'        => 'array',
		'uniqueItems' => true,
		'items'       => array(
			'type'    => 'integer',
			'minimum' => 0,
			'maximum' => 6,
		),
	);
	$days     = array(
		'type'    => 'integer',
		'minimum' => 0,
		'maximum' => DODD_MAX_DAYS,
	);
	$date     = array(
		'type'    => 'string',
		'pattern' => '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
	);

	return array(
		'type'                 => 'object',
		'properties'           => array(
			'workingDays'     => $weekdays,
			'cutOff'          => array(
				'type'    => 'string',
				'pattern' => '^(([01][0-9]|2[0-3]):[0-5][0-9])?$',
			),
			'preparationDays' => $days,
			'transitMin'      => $days,
			'transitMax'      => $days,
			'deliveryDays'    => $weekdays,
			'holidays'        => array(
				'type'     => 'array',
				'maxItems' => DODD_MAX_HOLIDAYS,
				'items'    => array(
					'type'                 => 'object',
					'properties'           => array(
						'from' => $date,
						'to'   => $date,
					),
					'required'             => array( 'from', 'to' ),
					'additionalProperties' => false,
				),
			),
		),
		'additionalProperties' => false,
	);
}

/**
 * Whether a value is a real date such as 2026-12-24.
 *
 * @param mixed $value Value to check.
 * @return bool Whether it is a date.
 */
function dodd_is_date( $value ) {
	return is_string( $value ) &&
		1 === preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/D', $value, $parts ) &&
		checkdate( (int) $parts[2], (int) $parts[3], (int) $parts[1] );
}

/**
 * Cleans a calendar: every part present and valid. A missing or broken part
 * gets its default; an empty list of weekdays stays empty (no estimate).
 *
 * @param mixed $value Calendar to clean.
 * @return array Calendar.
 */
function dodd_sanitize_calendar( $value ) {
	$value = is_array( $value ) ? $value : array();
	$clean = dodd_get_default_calendar();

	foreach ( array( 'workingDays', 'deliveryDays' ) as $key ) {
		if ( isset( $value[ $key ] ) && is_array( $value[ $key ] ) ) {
			$days = array_map( 'intval', array_filter( $value[ $key ], 'is_numeric' ) );
			$days = array_values( array_unique( array_intersect( $days, range( 0, 6 ) ) ) );
			sort( $days );
			$clean[ $key ] = $days;
		}
	}

	if (
		isset( $value['cutOff'] ) &&
		is_string( $value['cutOff'] ) &&
		1 === preg_match( '/^(([01][0-9]|2[0-3]):[0-5][0-9])?$/D', $value['cutOff'] )
	) {
		$clean['cutOff'] = $value['cutOff'];
	}

	foreach ( array( 'preparationDays', 'transitMin', 'transitMax' ) as $key ) {
		if ( isset( $value[ $key ] ) && is_numeric( $value[ $key ] ) ) {
			$clean[ $key ] = min( DODD_MAX_DAYS, max( 0, (int) $value[ $key ] ) );
		}
	}
	$clean['transitMax'] = max( $clean['transitMin'], $clean['transitMax'] );

	if ( isset( $value['holidays'] ) && is_array( $value['holidays'] ) ) {
		foreach ( $value['holidays'] as $holiday ) {
			if (
				is_array( $holiday ) &&
				isset( $holiday['from'], $holiday['to'] ) &&
				dodd_is_date( $holiday['from'] ) &&
				dodd_is_date( $holiday['to'] )
			) {
				$clean['holidays'][] = array(
					'from' => min( $holiday['from'], $holiday['to'] ),
					'to'   => max( $holiday['from'], $holiday['to'] ),
				);
			}
		}
		$clean['holidays'] = array_slice( $clean['holidays'], 0, DODD_MAX_HOLIDAYS );
	}

	return $clean;
}

/**
 * Registers the calendar setting, also for the REST API.
 *
 * Saving it needs `manage_options`, as for every site setting.
 */
function dodd_register_calendar_setting() {
	register_setting(
		'dodd',
		'dodd_calendar',
		array(
			'type'              => 'object',
			'label'             => __( 'Delivery calendar', 'designorbital-delivery-dates' ),
			'description'       => __( 'Working days, cut-off time, delivery times and holidays of the shop.', 'designorbital-delivery-dates' ),
			'sanitize_callback' => 'dodd_sanitize_calendar',
			'default'           => dodd_get_default_calendar(),
			'show_in_rest'      => array( 'schema' => dodd_get_calendar_schema() ),
		)
	);
}
add_action( 'init', 'dodd_register_calendar_setting' );

/**
 * Returns the shop's calendar.
 *
 * @return array Calendar.
 */
function dodd_get_calendar() {
	return dodd_sanitize_calendar( get_option( 'dodd_calendar', dodd_get_default_calendar() ) );
}

/**
 * Returns the delivery dates of an order placed now.
 *
 * @return array|null `ships`, `from` and `to` as Y-m-d, or null.
 */
function dodd_get_estimate() {
	return dodd_calculate_estimate( dodd_get_calendar(), current_datetime() );
}
