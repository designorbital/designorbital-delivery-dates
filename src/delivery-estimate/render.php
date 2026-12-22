<?php
/**
 * Delivery Estimate: prints the wrapper around the design, or nothing when the
 * product cannot get an estimate.
 *
 * @package DesignOrbitalDeliveryDates
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered inner blocks.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! dodd_get_page_estimate()['estimate'] ) {
	return;
}

// Outside a product (a shipping page), the shop's general estimate shows.
$dodd_product = function_exists( 'wc_get_product' )
	? wc_get_product( $block->context['postId'] ?? get_the_ID() )
	: false;

if ( $dodd_product && ! dodd_can_estimate_product( $dodd_product ) ) {
	return;
}

// The same for every estimate on the page, so it is printed once.
wp_interactivity_state( 'dodd', dodd_get_browser_data() );

printf(
	'<div %1$s data-wp-interactive="dodd" %2$s data-wp-init="callbacks.startClock" data-wp-bind--hidden="context.isHidden" data-wp-watch="callbacks.syncEstimate">%3$s</div>',
	get_block_wrapper_attributes(), // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by core.
	wp_interactivity_data_wp_context( array( 'isHidden' => false ) ), // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by core.
	$content // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- rendered inner blocks.
);
