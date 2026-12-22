<?php
/**
 * Ready designs for the Delivery Estimate block, shown by its Choose button
 * and Change design toolbar button, and in the inserter's Patterns tab.
 *
 * Made only of core blocks and the Delivery Date block, without colours or
 * fonts, so they follow the theme.
 *
 * @package DesignOrbitalDeliveryDates
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Returns the markup of a Delivery Date block.
 *
 * @param array $attributes Block attributes.
 * @return string Block markup.
 */
function dodd_pattern_date( $attributes = array() ) {
	return get_comment_delimited_block_content( 'designorbital-delivery-dates/delivery-date', $attributes, '' );
}

/**
 * Returns the markup of a core icon.
 *
 * @param string $icon  Icon name.
 * @param string $width Width.
 * @return string Block markup.
 */
function dodd_pattern_icon( $icon, $width ) {
	return '<!-- wp:icon {"icon":"core/' . $icon . '","style":{"dimensions":{"width":"' . $width . '"}}} /-->';
}

/**
 * Returns the markup of an icon with something next to it.
 *
 * @param string $icon    Icon markup.
 * @param string $content Block markup.
 * @return string Block markup.
 */
function dodd_pattern_row( $icon, $content ) {
	return '<!-- wp:group {"style":{"spacing":{"blockGap":"0.5em"}},"layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"center"}} -->
<div class="wp-block-group">' . $icon . '

' . $content . '</div>
<!-- /wp:group -->';
}

/**
 * Returns the markup of one step of the timeline: icon, title and date.
 *
 * @param string $icon  Icon name.
 * @param string $title Escaped title.
 * @param string $type  Date type.
 * @return string Block markup.
 */
function dodd_pattern_step( $icon, $title, $type ) {
	$date = dodd_pattern_date(
		array(
			'dateType' => $type,
			'style'    => array(
				'typography' => array(
					'textAlign' => 'center',
					// Keeps "Dec 28 – 30" on one line on phones.
					'fontSize'  => '0.875em',
				),
			),
		)
	);

	return '<!-- wp:group {"style":{"spacing":{"blockGap":"0.25em"}},"layout":{"type":"flex","orientation":"vertical","justifyContent":"center"}} -->
<div class="wp-block-group">' . dodd_pattern_icon( $icon, '28px' ) . '

<!-- wp:paragraph {"style":{"typography":{"textAlign":"center","fontWeight":"600"}}} -->
<p class="has-text-align-center" style="font-weight:600">' . $title . '</p>
<!-- /wp:paragraph -->

' . $date . '</div>
<!-- /wp:group -->';
}

/**
 * Returns the plugin's patterns.
 *
 * @return array[] Patterns keyed by name: `title` and `content`.
 */
function dodd_get_patterns() {
	$block  = 'wp:designorbital-delivery-dates/delivery-estimate';
	$get_it = array( 'prefix' => __( 'Get it', 'designorbital-delivery-dates' ) );

	return array(
		'simple-line' => array(
			'title'   => __( 'Delivery estimate: simple line', 'designorbital-delivery-dates' ),
			'content' => '<!-- ' . $block . ' -->
' . dodd_pattern_row( dodd_pattern_icon( 'scheduled', '24px' ), dodd_pattern_date( $get_it ) ) . '
<!-- /' . $block . ' -->',
		),
		'card'        => array(
			'title'   => __( 'Delivery estimate: card', 'designorbital-delivery-dates' ),
			'content' => '<!-- ' . $block . ' {"className":"is-style-card"} -->
' . dodd_pattern_row(
				dodd_pattern_icon( 'calendar', '36px' ),
				'<!-- wp:group {"style":{"spacing":{"blockGap":"0.15em"}},"layout":{"type":"flex","orientation":"vertical"}} -->
<div class="wp-block-group"><!-- wp:paragraph -->
<p>' . esc_html__( 'Estimated delivery', 'designorbital-delivery-dates' ) . '</p>
<!-- /wp:paragraph -->

' . dodd_pattern_date( array( 'style' => array( 'typography' => array( 'fontWeight' => '600' ) ) ) ) . '</div>
<!-- /wp:group -->'
			) . '
<!-- /' . $block . ' -->',
		),
		'timeline'    => array(
			'title'   => __( 'Delivery estimate: timeline', 'designorbital-delivery-dates' ),
			'content' => '<!-- ' . $block . ' {"className":"is-style-timeline"} -->
<!-- wp:group {"style":{"spacing":{"blockGap":"8px"}},"layout":{"type":"grid","columnCount":3,"minimumColumnWidth":null}} -->
<div class="wp-block-group">' .
				dodd_pattern_step( 'cart', esc_html__( 'Ordered', 'designorbital-delivery-dates' ), 'order' ) . "\n\n" .
				dodd_pattern_step( 'store', esc_html__( 'Ships', 'designorbital-delivery-dates' ), 'ships' ) . "\n\n" .
				dodd_pattern_step( 'home', esc_html__( 'Delivered', 'designorbital-delivery-dates' ), 'delivery' ) . '</div>
<!-- /wp:group -->
<!-- /' . $block . ' -->',
		),
		'compact'     => array(
			'title'   => __( 'Delivery estimate: compact, for product cards', 'designorbital-delivery-dates' ),
			'content' => '<!-- ' . $block . ' {"style":{"typography":{"fontSize":"0.875em"}}} -->
' . dodd_pattern_date( $get_it + array( 'style' => array( 'typography' => array( 'textAlign' => 'center' ) ) ) ) . '
<!-- /' . $block . ' -->',
		),
	);
}

/**
 * Registers the pattern category and the patterns.
 */
function dodd_register_patterns() {
	register_block_pattern_category(
		'dodd-designs',
		array( 'label' => __( 'Delivery Dates', 'designorbital-delivery-dates' ) )
	);

	/**
	 * Filters the Delivery Estimate patterns.
	 *
	 * Other code can add designs.
	 *
	 * @param array[] $patterns Patterns keyed by name: `title` and `content`.
	 */
	$patterns = apply_filters( 'dodd_patterns', dodd_get_patterns() );

	foreach ( $patterns as $name => $pattern ) {
		register_block_pattern(
			'designorbital-delivery-dates/' . $name,
			array(
				'title'         => $pattern['title'],
				'content'       => $pattern['content'],
				'categories'    => array( 'dodd-designs' ),
				'blockTypes'    => array( 'designorbital-delivery-dates/delivery-estimate' ),
				// The designs are small: a narrow preview keeps them readable.
				'viewportWidth' => 420,
			)
		);
	}
}
add_action( 'init', 'dodd_register_patterns' );
