<?php
/**
 * Plugin Name:       DesignOrbital Delivery Dates
 * Description:       Shows customers when their order will arrive, with a block you can place and style anywhere in your WooCommerce store.
 * Version:           1.0.0
 * Requires at least: 7.1
 * Requires PHP:      7.4
 * Requires Plugins:  woocommerce
 * Author:            DesignOrbital
 * Author URI:        https://designorbital.com/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       designorbital-delivery-dates
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Loads the plugin, unless the Pro version is active and replaces it.
 *
 * Checked on `plugins_loaded`, so every plugin is loaded whatever the order.
 */
function dodd_lite_load() {
	if ( defined( 'DODD_PRO_VERSION' ) ) {
		return;
	}

	define( 'DODD_VERSION', '1.0.0' );
	define( 'DODD_FILE', __FILE__ );
	define( 'DODD_DIR', trailingslashit( plugin_dir_path( DODD_FILE ) ) );
	define( 'DODD_ADMIN_PAGE', 'designorbital-delivery-dates-page' );

	require_once DODD_DIR . 'includes/bootstrap.php';
}
add_action( 'plugins_loaded', 'dodd_lite_load', 5 );
