/**
 * Webpack config: the `@wordpress/scripts` defaults, which build every block
 * found in src/ (block.json) and its script modules, plus the editor script
 * and the settings page.
 *
 * Blocks can be extended by add-on modules imported as `@dodd/addons/…`. This
 * plugin has none, so every such import resolves to an empty module.
 */
const path = require( 'path' );
// eslint-disable-next-line import/no-extraneous-dependencies -- provided by @wordpress/scripts.
const webpack = require( 'webpack' );
const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

const TEXT_DOMAIN = 'designorbital-delivery-dates';

/**
 * Add the plugin's settings to one `@wordpress/scripts` config.
 *
 * @param {Object} config Webpack config.
 * @return {Object} Updated config.
 */
const extendConfig = ( config ) => {
	const addonPlugin = new webpack.NormalModuleReplacementPlugin(
		/^@dodd\/addons\//,
		path.resolve( __dirname, 'src/shared/no-addon.js' )
	);
	// Missing add-on exports are expected: each one is checked before use.
	const ignoreWarnings = [
		...( config.ignoreWarnings ?? [] ),
		{
			message:
				/\(imported as 'addon'\) was not found in '@dodd\/addons\//,
		},
	];

	// The script module build: the blocks' viewScriptModule files only.
	if ( config.output?.module ) {
		return {
			...config,
			ignoreWarnings,
			plugins: [ ...config.plugins, addonPlugin ],
		};
	}

	const defaultEntry = config.entry;

	return {
		...config,
		entry: async () => ( {
			...( typeof defaultEntry === 'function'
				? await defaultEntry()
				: defaultEntry ),
			// Category logo and editor data.
			'editor/index': path.resolve( __dirname, 'src/editor/index.js' ),
			// WooCommerce → Delivery Dates.
			'admin/index': path.resolve( __dirname, 'src/admin/index.js' ),
		} ),
		output: {
			...config.output,
			uniqueName: TEXT_DOMAIN,
		},
		ignoreWarnings,
		plugins: [ ...config.plugins, addonPlugin ],
	};
};

module.exports = Array.isArray( defaultConfig )
	? defaultConfig.map( extendConfig )
	: extendConfig( defaultConfig );
