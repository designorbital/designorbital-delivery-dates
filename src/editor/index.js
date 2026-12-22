/**
 * Gives the "DesignOrbital Blocks" inserter category its small logo. PHP can
 * only name a Dashicon, so the image is set here. The slug comes from PHP
 * (includes/editor.php).
 */

/**
 * WordPress dependencies
 */
import { updateCategory } from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import logo from './logo.webp';

// A component, not an element: core's Icon would force an element to 24px.
const CategoryLogo = () => (
	<img
		className="dodd-category-logo"
		src={ logo }
		alt=""
		width="18"
		height="18"
	/>
);

if ( window.doddEditor?.category ) {
	updateCategory( window.doddEditor.category, { icon: CategoryLogo } );
}
