<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}
// This file is generated. Do not modify it manually.
return array(
	'delivery-date' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'designorbital-delivery-dates/delivery-date',
		'version' => '1.0.0',
		'title' => 'Delivery Date',
		'category' => 'designorbital-starter-blocks',
		'description' => 'The delivery, shipping or order date of an order placed now, with your own text before it.',
		'keywords' => array(
			'delivery',
			'shipping',
			'date'
		),
		'textdomain' => 'designorbital-delivery-dates',
		'ancestor' => array(
			'designorbital-delivery-dates/delivery-estimate'
		),
		'attributes' => array(
			'dateType' => array(
				'type' => 'string',
				'enum' => array(
					'delivery',
					'ships',
					'order'
				),
				'default' => 'delivery'
			),
			'prefix' => array(
				'type' => 'string',
				'default' => '',
				'role' => 'content'
			)
		),
		'usesContext' => array(
			'dodd/showRange',
			'dodd/dateFormat',
			'dodd/relativeDays'
		),
		'supports' => array(
			'html' => false,
			'interactivity' => true,
			'color' => array(
				'background' => true,
				'text' => true,
				'link' => false
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true,
				'textAlign' => true,
				'__experimentalFontFamily' => true,
				'__experimentalFontWeight' => true,
				'__experimentalFontStyle' => true,
				'__experimentalTextTransform' => true,
				'__experimentalLetterSpacing' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			)
		),
		'example' => array(
			'attributes' => array(
				'prefix' => 'Get it'
			)
		),
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'delivery-estimate' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'designorbital-delivery-dates/delivery-estimate',
		'version' => '1.0.0',
		'title' => 'Delivery Estimate',
		'category' => 'designorbital-starter-blocks',
		'description' => 'Show when an order placed now will arrive, on product pages and product cards. Stays right on cached pages.',
		'keywords' => array(
			'delivery date',
			'shipping',
			'woocommerce',
			'arrives'
		),
		'textdomain' => 'designorbital-delivery-dates',
		'attributes' => array(
			'showRange' => array(
				'type' => 'boolean',
				'default' => true
			),
			'dateFormat' => array(
				'type' => 'string',
				'default' => 'M j'
			),
			'relativeDays' => array(
				'type' => 'boolean',
				'default' => true
			)
		),
		'usesContext' => array(
			'postId',
			'postType'
		),
		'providesContext' => array(
			'dodd/showRange' => 'showRange',
			'dodd/dateFormat' => 'dateFormat',
			'dodd/relativeDays' => 'relativeDays'
		),
		'supports' => array(
			'html' => false,
			'anchor' => true,
			'align' => array(
				'wide',
				'full'
			),
			'interactivity' => true,
			'color' => array(
				'background' => true,
				'text' => true,
				'link' => true
			),
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true
			),
			'__experimentalBorder' => array(
				'color' => true,
				'radius' => true,
				'style' => true,
				'width' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'default',
				'label' => 'Default',
				'isDefault' => true
			),
			array(
				'name' => 'card',
				'label' => 'Card'
			),
			array(
				'name' => 'timeline',
				'label' => 'Timeline'
			)
		),
		'example' => array(
			'innerBlocks' => array(
				array(
					'name' => 'designorbital-delivery-dates/delivery-date',
					'attributes' => array(
						'prefix' => 'Get it'
					)
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScriptModule' => 'file:./view.js',
		'render' => 'file:./render.php'
	)
);
