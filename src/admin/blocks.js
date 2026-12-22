/**
 * The Blocks screen: what each block does, with its pages.
 */

/**
 * WordPress dependencies
 */
import { Button } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { page, seen } from '@wordpress/icons';

/**
 * A block's pages, as small icons with a tooltip. Nothing without pages.
 *
 * @param {Object} props       Props.
 * @param {string} props.title Block title.
 * @param {Object} props.links URLs keyed by `preview` and `docs`.
 * @return {?Element} Links.
 */
function CardLinks( { title, links } ) {
	const items = [
		{
			href: links.preview,
			icon: seen,
			text: __( 'Live Preview', 'designorbital-delivery-dates' ),
			label: sprintf(
				/* translators: %s: block title. */
				__(
					'Live Preview of %s (opens in a new tab)',
					'designorbital-delivery-dates'
				),
				title
			),
		},
		{
			href: links.docs,
			icon: page,
			text: __( 'Documentation', 'designorbital-delivery-dates' ),
			label: sprintf(
				/* translators: %s: block title. */
				__(
					'Documentation of %s (opens in a new tab)',
					'designorbital-delivery-dates'
				),
				title
			),
		},
	].filter( ( { href } ) => href );

	if ( ! items.length ) {
		return null;
	}

	return (
		<ul className="dodd-block__links">
			{ items.map( ( { href, icon, text, label } ) => (
				<li key={ text }>
					<Button
						size="small"
						icon={ icon }
						iconSize={ 20 }
						href={ href }
						target="_blank"
						rel="noopener noreferrer"
						label={ text }
						showTooltip
						aria-label={ label }
					/>
				</li>
			) ) }
		</ul>
	);
}

/**
 * The Blocks screen.
 *
 * @return {Element} Screen.
 */
export default function Blocks() {
	return (
		<>
			<header className="dodd-app__header">
				<h1>{ __( 'Blocks', 'designorbital-delivery-dates' ) }</h1>
				<p>
					{ __(
						'Find them in the block editor under DesignOrbital Blocks.',
						'designorbital-delivery-dates'
					) }
				</p>
			</header>
			<div className="dodd-blocks">
				{ window.doddEditor.blocks.map(
					( { name, title, description, links } ) => (
						<section key={ name } className="dodd-card">
							<div className="dodd-block__head">
								<h2>{ title }</h2>
								<CardLinks title={ title } links={ links } />
							</div>
							<p>{ description }</p>
						</section>
					)
				) }
			</div>
		</>
	);
}
