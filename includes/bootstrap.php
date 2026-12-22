<?php
/**
 * Loads the plugin's code.
 *
 * The plugin's main file defines DODD_VERSION, DODD_FILE and DODD_DIR first.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once DODD_DIR . 'includes/estimate.php';
require_once DODD_DIR . 'includes/calendar.php';
require_once DODD_DIR . 'includes/format.php';
require_once DODD_DIR . 'includes/editor.php';
require_once DODD_DIR . 'includes/patterns.php';
require_once DODD_DIR . 'includes/blocks.php';
require_once DODD_DIR . 'includes/links.php';
require_once DODD_DIR . 'includes/settings-page.php';

/**
 * Tells WooCommerce that the plugin works with its order tables and with the
 * Cart and Checkout blocks.
 */
function dodd_declare_woocommerce_features() {
	if ( class_exists( '\Automattic\WooCommerce\Utilities\FeaturesUtil' ) ) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', DODD_FILE, true );
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'cart_checkout_blocks', DODD_FILE, true );
	}
}
add_action( 'before_woocommerce_init', 'dodd_declare_woocommerce_features' );
