<?php
/**
 * WooCommerce → Delivery Dates: the plugin's admin page, with its Dashboard,
 * Blocks and Calendar screens.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Returns the address of the Calendar screen.
 *
 * @return string URL.
 */
function dodd_get_calendar_url() {
	return admin_url( 'admin.php?page=' . DODD_ADMIN_PAGE . '#/calendar' );
}

/**
 * Adds the page to the WooCommerce menu.
 */
function dodd_add_settings_page() {
	$hook = add_submenu_page(
		'woocommerce',
		__( 'Delivery Dates', 'designorbital-delivery-dates' ),
		__( 'Delivery Dates', 'designorbital-delivery-dates' ),
		'manage_options',
		DODD_ADMIN_PAGE,
		'dodd_render_settings_page'
	);

	if ( $hook ) {
		add_action( 'admin_print_scripts-' . $hook, 'dodd_enqueue_settings_page' );
		add_action( 'load-' . $hook, 'dodd_prepare_settings_page' );
	}
}
add_action( 'admin_menu', 'dodd_add_settings_page', 60 );

/**
 * Hooks up what only this page needs.
 */
function dodd_prepare_settings_page() {
	add_filter( 'admin_body_class', 'dodd_admin_body_class' );
}

/**
 * Marks the page so its styles can adjust the wp-admin layout.
 *
 * @param string $classes Body classes.
 * @return string Body classes.
 */
function dodd_admin_body_class( $classes ) {
	return $classes . ' dodd-admin-page';
}

/**
 * Prints the element the page is drawn into by build/admin/index.js.
 */
function dodd_render_settings_page() {
	printf(
		'<div id="dodd-settings"><p class="dodd-loading">%s</p></div>',
		esc_html__( 'Loading…', 'designorbital-delivery-dates' )
	);
}

/**
 * Enqueues the page's script and styles.
 */
function dodd_enqueue_settings_page() {
	$asset_file = DODD_DIR . 'build/admin/index.asset.php';

	if ( ! file_exists( $asset_file ) ) {
		return;
	}

	$asset = require $asset_file;
	$data  = array_merge(
		dodd_get_editor_data(),
		array(
			'startOfWeek'  => (int) get_option( 'start_of_week', 1 ),
			'maxDays'      => DODD_MAX_DAYS,
			'maxHolidays'  => DODD_MAX_HOLIDAYS,
			'zone'         => wp_timezone_string(),
			'generalUrl'   => admin_url( 'options-general.php' ),
			'templatesUrl' => wp_is_block_theme() ? admin_url( 'site-editor.php?p=/template' ) : '',
			'version'      => DODD_VERSION,
			'links'        => dodd_get_links(),
			'blocks'       => dodd_get_block_cards(),
		)
	);

	wp_enqueue_script(
		'dodd-settings',
		plugin_dir_url( DODD_FILE ) . 'build/admin/index.js',
		$asset['dependencies'],
		$asset['version'],
		true
	);
	wp_enqueue_style(
		'dodd-settings',
		plugin_dir_url( DODD_FILE ) . 'build/admin/index.css',
		array( 'wp-components' ),
		$asset['version']
	);
	wp_style_add_data( 'dodd-settings', 'rtl', 'replace' );
	wp_set_script_translations( 'dodd-settings', 'designorbital-delivery-dates' );
	wp_add_inline_script(
		'dodd-settings',
		'window.doddEditor = ' . wp_json_encode( $data, JSON_HEX_TAG | JSON_HEX_AMP ) . ';',
		'before'
	);
}

/**
 * Adds a "Settings" link to the plugin's row on the Plugins screen.
 *
 * @param string[] $links Action links.
 * @return string[] Action links.
 */
function dodd_plugin_action_links( $links ) {
	array_unshift(
		$links,
		sprintf(
			'<a href="%1$s">%2$s</a>',
			esc_url( dodd_get_calendar_url() ),
			esc_html__( 'Settings', 'designorbital-delivery-dates' )
		)
	);

	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( DODD_FILE ), 'dodd_plugin_action_links' );
