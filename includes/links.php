<?php
/**
 * The pages on designorbital.com the admin page links to.
 *
 * One central list. A link left empty is not shown, so a page that is not
 * online yet never becomes a broken link.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Returns the admin page's links.
 *
 * @return array Plugin pages keyed by `docs`, `preview` and `contact`, and under
 *               `blocks` the `docs` and `preview` pages keyed by block name.
 */
function dodd_get_links() {
	$demo = 'https://demo.designorbital.com/woo-plugins/delivery-dates/';
	$docs = 'https://designorbital.com/wordpress-doc/how-to-use-designorbital-delivery-dates/';

	/**
	 * Filters the admin page's links.
	 *
	 * @param array $links Links; an empty one is not shown.
	 */
	return (array) apply_filters(
		'dodd_links',
		array(
			'docs'    => $docs,
			'preview' => $demo,
			'contact' => 'https://designorbital.com/contact/',
			'blocks'  => array(
				'designorbital-delivery-dates/delivery-estimate' => array(
					'preview' => $demo,
					'docs'    => $docs,
				),
				'designorbital-delivery-dates/delivery-date' => array(
					'preview' => $demo,
					'docs'    => $docs,
				),
			),
		)
	);
}

/**
 * Returns the cards of the Blocks screen.
 *
 * @return array[] Arrays with `name`, `title`, `description` and `links`.
 */
function dodd_get_block_cards() {
	$links = dodd_get_links();
	$cards = array();

	foreach ( array( 'delivery-estimate', 'delivery-date' ) as $slug ) {
		$name  = 'designorbital-delivery-dates/' . $slug;
		$block = WP_Block_Type_Registry::get_instance()->get_registered( $name );

		if ( $block ) {
			$cards[] = array(
				'name'        => $name,
				'title'       => $block->title,
				'description' => $block->description,
				'links'       => $links['blocks'][ $name ] ?? array(),
			);
		}
	}

	return $cards;
}
