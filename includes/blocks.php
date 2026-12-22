<?php
/**
 * Registers the blocks, and what they share on the front end.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers every block in the manifest made by `wp-scripts build-blocks-manifest`.
 */
function dodd_register_blocks() {
	$manifest = DODD_DIR . 'build/blocks-manifest.php';

	if ( file_exists( $manifest ) ) {
		wp_register_block_types_from_metadata_collection( DODD_DIR . 'build', $manifest );
	}
}
add_action( 'init', 'dodd_register_blocks' );

/**
 * Whether a product can get an estimate: in stock now, and sent by the shop.
 *
 * @param WC_Product $product Product.
 * @return bool Whether to show it.
 */
function dodd_can_estimate_product( $product ) {
	$can = $product->is_in_stock() &&
		! $product->is_on_backorder( 1 ) &&
		$product->needs_shipping() &&
		! $product->is_downloadable() &&
		! $product->is_type( 'external' );

	/**
	 * Filters whether a product shows a delivery estimate.
	 *
	 * @param bool       $can     Whether to show it.
	 * @param WC_Product $product Product.
	 */
	return (bool) apply_filters( 'dodd_can_estimate_product', $can, $product );
}

/**
 * Returns the estimate and what is needed to write it, once per page view.
 *
 * @return array `estimate`, `today` and `words`.
 */
function dodd_get_page_estimate() {
	static $data = null;

	if ( null === $data ) {
		$data = array(
			'estimate' => dodd_get_estimate(),
			'today'    => current_datetime()->format( 'Y-m-d' ),
			'words'    => dodd_get_date_words(),
		);
	}

	return $data;
}

/**
 * Returns what the browser needs to work out the estimate again.
 *
 * @return array Data.
 */
function dodd_get_browser_data() {
	return array(
		'calendar' => dodd_get_calendar(),
		'words'    => dodd_get_page_estimate()['words'],
		'timezone' => (string) get_option( 'timezone_string', '' ),
		'offset'   => (float) get_option( 'gmt_offset', 0 ),
	);
}
