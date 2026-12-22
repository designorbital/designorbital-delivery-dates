/**
 * Delivery Estimate: holds a design made of WordPress blocks and Delivery Date
 * blocks.
 */

/**
 * WordPress dependencies
 */
import { InnerBlocks } from '@wordpress/block-editor';
import { registerBlockType } from '@wordpress/blocks';
import { scheduled } from '@wordpress/icons';

/**
 * Internal dependencies
 */
import metadata from './block.json';
import './style.scss';
import Edit from './edit';
import variations from './variations';

registerBlockType( metadata.name, {
	icon: scheduled,
	edit: Edit,
	// Only the inner blocks; render.php prints the wrapper.
	save: () => <InnerBlocks.Content />,
	variations,
} );
