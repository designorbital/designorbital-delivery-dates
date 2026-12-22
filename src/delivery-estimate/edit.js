/**
 * WordPress dependencies
 */
import {
	BlockControls,
	InspectorControls,
	store as blockEditorStore,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import {
	cloneBlock,
	createBlocksFromInnerBlocksTemplate,
} from '@wordpress/blocks';
import {
	ExternalLink,
	PanelBody,
	SelectControl,
	ToggleControl,
	ToolbarButton,
} from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import {
	DesignModal,
	DesignPlaceholder,
	usePatterns,
} from '../shared/design-picker';
import { getCurrentText, getFormatOptions } from '../shared/editor-data';

/**
 * Editor view: a placeholder until a design is chosen, then the design.
 *
 * @param {Object}                       props               Props.
 * @param {string}                       props.name          Block name.
 * @param {string}                       props.clientId      Block client ID.
 * @param {Object}                       props.attributes    Block attributes.
 * @param {(attributes: Object) => void} props.setAttributes Updates attributes.
 * @return {Element} Block in the editor.
 */
export default function Edit( { name, clientId, attributes, setAttributes } ) {
	const [ isModalOpen, setModalOpen ] = useState( false );
	const patterns = usePatterns( name, clientId );
	const hasInnerBlocks = useSelect(
		( select ) => select( blockEditorStore ).getBlockCount( clientId ) > 0,
		[ clientId ]
	);
	const { replaceBlock, replaceInnerBlocks } =
		useDispatch( blockEditorStore );
	const blockProps = useBlockProps();
	const innerBlocksProps = useInnerBlocksProps( blockProps );
	const { showRange, dateFormat, relativeDays } = attributes;
	const { settings } = window.doddEditor;
	const hasEstimate = !! getCurrentText( {
		type: 'delivery',
		format: 'M j',
	} );

	const modal = isModalOpen && (
		<DesignModal
			name={ name }
			clientId={ clientId }
			onChoose={ ( blocks ) =>
				// The new design keeps the block's date settings.
				replaceBlock(
					clientId,
					blocks.map( ( block ) =>
						block.name === name
							? cloneBlock( block, {
									showRange,
									dateFormat,
									relativeDays,
								} )
							: block
					)
				)
			}
			onClose={ () => setModalOpen( false ) }
		/>
	);

	if ( ! hasInnerBlocks ) {
		return (
			<div { ...blockProps }>
				<DesignPlaceholder
					name={ name }
					clientId={ clientId }
					instructions={ __(
						'Choose a design for your delivery estimate, or start blank.',
						'designorbital-delivery-dates'
					) }
					blankText={ __(
						'Choose a layout to start from.',
						'designorbital-delivery-dates'
					) }
					onOpen={ () => setModalOpen( true ) }
					onStart={ ( variation ) =>
						replaceInnerBlocks(
							clientId,
							createBlocksFromInnerBlocksTemplate(
								variation.innerBlocks
							),
							true
						)
					}
				/>
				{ modal }
			</div>
		);
	}

	return (
		<>
			{ patterns.length > 0 && (
				<BlockControls group="other">
					<ToolbarButton onClick={ () => setModalOpen( true ) }>
						{ __(
							'Change design',
							'designorbital-delivery-dates'
						) }
					</ToolbarButton>
				</BlockControls>
			) }
			<InspectorControls>
				<PanelBody
					title={ __( 'Dates', 'designorbital-delivery-dates' ) }
				>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Show first and last date',
							'designorbital-delivery-dates'
						) }
						help={
							showRange
								? __(
										'Such as “Dec 24 – 28”.',
										'designorbital-delivery-dates'
									)
								: __(
										'Only the last date shows, the safest promise.',
										'designorbital-delivery-dates'
									)
						}
						checked={ showRange }
						onChange={ ( value ) =>
							setAttributes( { showRange: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __(
							'Date format',
							'designorbital-delivery-dates'
						) }
						value={ dateFormat }
						options={ getFormatOptions() }
						onChange={ ( value ) =>
							setAttributes( { dateFormat: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Write “today” and “tomorrow”',
							'designorbital-delivery-dates'
						) }
						help={ __(
							'Instead of the date, when a single date is that close.',
							'designorbital-delivery-dates'
						) }
						checked={ relativeDays }
						onChange={ ( value ) =>
							setAttributes( { relativeDays: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __(
						'Delivery calendar',
						'designorbital-delivery-dates'
					) }
				>
					<p>
						{ hasEstimate
							? __(
									'Working days, delivery times and holidays are the same for the whole shop.',
									'designorbital-delivery-dates'
								)
							: __(
									'The shop’s calendar has no open days, so visitors see no estimate.',
									'designorbital-delivery-dates'
								) }
					</p>
					{ settings && (
						<ExternalLink href={ settings }>
							{ __(
								'Edit the calendar',
								'designorbital-delivery-dates'
							) }
						</ExternalLink>
					) }
				</PanelBody>
			</InspectorControls>
			<div { ...innerBlocksProps } />
			{ modal }
		</>
	);
}
