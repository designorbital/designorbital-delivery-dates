/**
 * Start blank: simple layouts, shown by the placeholder.
 */

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { calendar, row, stack } from '@wordpress/icons';

const DATE = [
	'designorbital-delivery-dates/delivery-date',
	{ prefix: __( 'Get it', 'designorbital-delivery-dates' ) },
];

const variations = [
	{
		name: 'date',
		title: __( 'Date only', 'designorbital-delivery-dates' ),
		description: __(
			'One line of text with the date.',
			'designorbital-delivery-dates'
		),
		icon: calendar,
		scope: [ 'block' ],
		innerBlocks: [ DATE ],
	},
	{
		name: 'icon-date',
		title: __( 'Icon and date', 'designorbital-delivery-dates' ),
		description: __(
			'An icon with the date next to it.',
			'designorbital-delivery-dates'
		),
		icon: row,
		scope: [ 'block' ],
		innerBlocks: [
			[
				'core/group',
				{
					style: { spacing: { blockGap: '0.5em' } },
					layout: { type: 'flex', flexWrap: 'nowrap' },
				},
				[
					[
						'core/icon',
						{
							icon: 'core/scheduled',
							style: { dimensions: { width: '24px' } },
						},
					],
					DATE,
				],
			],
		],
	},
	{
		name: 'title-date',
		title: __( 'Title above the date', 'designorbital-delivery-dates' ),
		description: __(
			'A small title with the date below it.',
			'designorbital-delivery-dates'
		),
		icon: stack,
		scope: [ 'block' ],
		innerBlocks: [
			[
				'core/group',
				{
					style: { spacing: { blockGap: '0.2em' } },
					layout: { type: 'flex', orientation: 'vertical' },
				},
				[
					[
						'core/paragraph',
						{
							content: __(
								'Estimated delivery',
								'designorbital-delivery-dates'
							),
						},
					],
					[ DATE[ 0 ] ],
				],
			],
		],
	},
];

export default variations;
