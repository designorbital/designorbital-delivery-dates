<?php
/**
 * Editor-wide additions: the inserter category and the data the blocks need.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The inserter category, shared with the other DesignOrbital plugins so all
 * DesignOrbital blocks sit together.
 */
define( 'DODD_BLOCK_CATEGORY', 'designorbital-starter-blocks' );

/**
 * Adds the "DesignOrbital Blocks" category at the top of the inserter, unless
 * another DesignOrbital plugin has already added it.
 *
 * Other block plugins also put their category first, so this runs last.
 *
 * @param array $categories Block categories.
 * @return array Block categories.
 */
function dodd_block_categories( $categories ) {
	$categories = (array) $categories;

	if ( in_array( DODD_BLOCK_CATEGORY, wp_list_pluck( $categories, 'slug' ), true ) ) {
		return $categories;
	}

	// The logo is set in src/editor/index.js.
	array_unshift(
		$categories,
		array(
			'slug'  => DODD_BLOCK_CATEGORY,
			'title' => __( 'DesignOrbital Blocks', 'designorbital-delivery-dates' ),
			'icon'  => null,
		)
	);

	return $categories;
}
add_filter( 'block_categories_all', 'dodd_block_categories', PHP_INT_MAX );

/**
 * Returns the data the blocks and the settings page need in the browser.
 *
 * @return array Data.
 */
function dodd_get_editor_data() {
	return array_merge(
		dodd_get_browser_data(),
		array(
			'category' => DODD_BLOCK_CATEGORY,
			'formats'  => dodd_get_date_formats(),
			// Only for users who may change it.
			'settings' => current_user_can( 'manage_options' ) ? dodd_get_calendar_url() : '',
		)
	);
}

/**
 * Enqueues the editor script: category logo and the blocks' data.
 */
function dodd_enqueue_editor_script() {
	$asset_file = DODD_DIR . 'build/editor/index.asset.php';

	if ( ! file_exists( $asset_file ) ) {
		return;
	}

	$asset = require $asset_file;

	wp_enqueue_script(
		'dodd-editor',
		plugin_dir_url( DODD_FILE ) . 'build/editor/index.js',
		$asset['dependencies'],
		$asset['version'],
		true
	);
	wp_add_inline_script(
		'dodd-editor',
		'window.doddEditor = ' . wp_json_encode( dodd_get_editor_data(), JSON_HEX_TAG | JSON_HEX_AMP ) . ';',
		'before'
	);
}
add_action( 'enqueue_block_editor_assets', 'dodd_enqueue_editor_script' );
