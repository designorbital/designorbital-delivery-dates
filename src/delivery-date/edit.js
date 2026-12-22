/**
 * WordPress dependencies
 */
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, SelectControl, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import { getCurrentText } from '../shared/editor-data';

/**
 * Editor view: the date for an order placed now.
 *
 * @param {Object}                       props               Props.
 * @param {Object}                       props.attributes    Block attributes.
 * @param {(attributes: Object) => void} props.setAttributes Updates attributes.
 * @param {Object}                       props.context       Block context.
 * @return {Element} Block in the editor.
 */
export default function Edit( { attributes, setAttributes, context } ) {
	const { dateType, prefix } = attributes;
	const text = getCurrentText( {
		type: dateType,
		range: context[ 'dodd/showRange' ] ?? true,
		format: context[ 'dodd/dateFormat' ] ?? 'M j',
		relative: context[ 'dodd/relativeDays' ] ?? true,
		inSentence: prefix.trim() !== '',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Date', 'designorbital-delivery-dates' ) }
				>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Show', 'designorbital-delivery-dates' ) }
						value={ dateType }
						options={ [
							{
								value: 'delivery',
								label: __(
									'Delivery date',
									'designorbital-delivery-dates'
								),
							},
							{
								value: 'ships',
								label: __(
									'Shipping date',
									'designorbital-delivery-dates'
								),
							},
							{
								value: 'order',
								label: __(
									'Order date (today)',
									'designorbital-delivery-dates'
								),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { dateType: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __(
							'Text before the date',
							'designorbital-delivery-dates'
						) }
						help={ __(
							'Such as “Get it” or “Arrives”. Leave it empty for the date alone.',
							'designorbital-delivery-dates'
						) }
						value={ prefix }
						onChange={ ( value ) =>
							setAttributes( { prefix: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<p { ...useBlockProps() }>
				{ prefix.trim() !== '' && (
					<>
						<span className="dodd-prefix">
							{ prefix.trim() }
						</span>{ ' ' }
					</>
				) }
				<span className="dodd-date">
					{ text ||
						__(
							'No date: check the calendar',
							'designorbital-delivery-dates'
						) }
				</span>
			</p>
		</>
	);
}
