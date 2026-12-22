<?php
/**
 * Delivery Date: one date of the estimate, with optional text before it. The
 * server writes it for the first view; the browser keeps it right.
 *
 * @package DesignOrbitalDeliveryDates
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block content.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$dodd_prefix  = trim( $attributes['prefix'] );
$dodd_options = array(
	'type'       => $attributes['dateType'],
	'range'      => (bool) ( $block->context['dodd/showRange'] ?? true ),
	'format'     => dodd_get_date_format( $block->context['dodd/dateFormat'] ?? '' ),
	'relative'   => (bool) ( $block->context['dodd/relativeDays'] ?? true ),
	'inSentence' => '' !== $dodd_prefix,
);
$dodd_page    = dodd_get_page_estimate();
$dodd_text    = dodd_get_date_text( $dodd_page['estimate'], $dodd_page['today'], $dodd_options, $dodd_page['words'] );

if ( '' === $dodd_text ) {
	return;
}

printf(
	'<p %1$s data-wp-interactive="dodd" %2$s data-wp-watch="callbacks.syncDate">%3$s<span class="dodd-date" data-wp-text="context.text">%4$s</span></p>',
	get_block_wrapper_attributes(), // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by core.
	wp_interactivity_data_wp_context( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by core.
		array(
			'options' => $dodd_options,
			'text'    => $dodd_text,
		)
	),
	'' !== $dodd_prefix ? '<span class="dodd-prefix">' . esc_html( $dodd_prefix ) . '</span> ' : '',
	esc_html( $dodd_text )
);
