/**
 * The Dashboard screen: the first steps, what customers see now, and help.
 */

/**
 * WordPress dependencies
 */
import { Button, ExternalLink } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { Icon, lifesaver, page, seen } from '@wordpress/icons';

/**
 * Internal dependencies
 */
import Preview from './preview';
import useCalendar from './use-calendar';

/**
 * The help cards. A card without a link is left out.
 *
 * @return {Element} Cards.
 */
function HelpCards() {
	const { docs, preview, contact } = window.doddEditor.links;
	const cards = [
		{
			href: docs,
			icon: page,
			title: __( 'Documentation', 'designorbital-delivery-dates' ),
			text: __(
				'Step-by-step help with the calendar, the block and its designs.',
				'designorbital-delivery-dates'
			),
			link: __( 'Read the docs', 'designorbital-delivery-dates' ),
		},
		{
			href: preview,
			icon: seen,
			title: __( 'Live Preview', 'designorbital-delivery-dates' ),
			text: __(
				'See every design at work before you use it.',
				'designorbital-delivery-dates'
			),
			link: __( 'View the designs', 'designorbital-delivery-dates' ),
		},
		{
			href: contact,
			icon: lifesaver,
			title: __( 'Need help?', 'designorbital-delivery-dates' ),
			text: __(
				'Questions, or something not working? Send us a message.',
				'designorbital-delivery-dates'
			),
			link: __( 'Contact us', 'designorbital-delivery-dates' ),
		},
	].filter( ( { href } ) => href );

	return (
		<div className="dodd-help-cards">
			{ cards.map( ( { href, icon, title, text, link } ) => (
				<section key={ title } className="dodd-card">
					<h2>
						<Icon icon={ icon } size={ 24 } />
						{ title }
					</h2>
					<p>{ text }</p>
					<ExternalLink href={ href }>{ link }</ExternalLink>
				</section>
			) ) }
		</div>
	);
}

/**
 * The Dashboard screen.
 *
 * @return {Element} Screen.
 */
export default function Dashboard() {
	const { calendar } = useCalendar();
	const { templatesUrl, version } = window.doddEditor;

	return (
		<>
			<header className="dodd-app__header">
				<h1>{ __( 'Dashboard', 'designorbital-delivery-dates' ) }</h1>
			</header>
			<section className="dodd-card dodd-welcome">
				<h2>
					{ __(
						'Welcome to Delivery Dates',
						'designorbital-delivery-dates'
					) }
				</h2>
				<p>
					{ __(
						'Tell customers when their order will arrive. Set your calendar once, then add the Delivery Estimate block to your product pages and product cards.',
						'designorbital-delivery-dates'
					) }
				</p>
				<div className="dodd-welcome__actions">
					<Button
						__next40pxDefaultSize
						variant="primary"
						href="#/calendar"
					>
						{ __(
							'Set your calendar',
							'designorbital-delivery-dates'
						) }
					</Button>
					<span>
						{ sprintf(
							/* translators: %s: plugin version number. */
							__( 'Version %s', 'designorbital-delivery-dates' ),
							version
						) }
					</span>
				</div>
			</section>
			<div className="dodd-columns">
				<section className="dodd-card">
					<h2>
						{ __(
							'Show it in your shop',
							'designorbital-delivery-dates'
						) }
					</h2>
					<ol>
						<li>
							{ __(
								'Open the Single Product template in the Site Editor.',
								'designorbital-delivery-dates'
							) }
						</li>
						<li>
							{ __(
								'Add the Delivery Estimate block, for example below the price.',
								'designorbital-delivery-dates'
							) }
						</li>
						<li>
							{ __(
								'Choose a design and save.',
								'designorbital-delivery-dates'
							) }
						</li>
					</ol>
					{ templatesUrl && (
						<Button
							__next40pxDefaultSize
							variant="secondary"
							href={ templatesUrl }
						>
							{ __(
								'Open templates',
								'designorbital-delivery-dates'
							) }
						</Button>
					) }
				</section>
				{ calendar && <Preview calendar={ calendar } /> }
			</div>
			<HelpCards />
		</>
	);
}
