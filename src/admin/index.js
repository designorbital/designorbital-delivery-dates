/**
 * WooCommerce → Delivery Dates: a sidebar with the plugin's screens. A new
 * feature gets its own entry in NAV, once it works.
 */

/**
 * WordPress dependencies
 */
import { Button } from '@wordpress/components';
import { createRoot, useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import {
	blockDefault,
	calendar as calendarIcon,
	chevronLeft,
	chevronRight,
	home,
	Icon,
} from '@wordpress/icons';

/**
 * Internal dependencies
 */
import Blocks from './blocks';
import Calendar from './calendar';
import Dashboard from './dashboard';
import useCalendar from './use-calendar';
import './admin.scss';

// Sidebar groups. A group without a heading sits at the top.
const NAV = [
	{
		items: [
			{
				id: 'dashboard',
				label: __( 'Dashboard', 'designorbital-delivery-dates' ),
				icon: home,
				Component: Dashboard,
			},
		],
	},
	{
		heading: __( 'Build', 'designorbital-delivery-dates' ),
		items: [
			{
				id: 'blocks',
				label: __( 'Blocks', 'designorbital-delivery-dates' ),
				icon: blockDefault,
				Component: Blocks,
			},
		],
	},
	{
		heading: __( 'Manage', 'designorbital-delivery-dates' ),
		items: [
			{
				id: 'calendar',
				label: __( 'Calendar', 'designorbital-delivery-dates' ),
				icon: calendarIcon,
				Component: Calendar,
			},
		],
	},
];

const SCREENS = NAV.flatMap( ( { items } ) => items );

const COLLAPSED_KEY = 'dodd-admin-sidebar-collapsed';

const screenFromHash = () =>
	SCREENS.find( ( { id } ) => `#/${ id }` === window.location.hash ) ??
	SCREENS[ 0 ];

const readCollapsed = () => {
	try {
		return window.localStorage.getItem( COLLAPSED_KEY ) === '1';
	} catch {
		return false;
	}
};

const writeCollapsed = ( value ) => {
	try {
		window.localStorage.setItem( COLLAPSED_KEY, value ? '1' : '0' );
	} catch {
		// The sidebar simply starts expanded next time.
	}
};

/**
 * The admin page.
 *
 * @return {Element} Page content.
 */
function App() {
	const [ screen, setScreen ] = useState( screenFromHash );
	const [ isCollapsed, setCollapsed ] = useState( readCollapsed );
	const { hasEdits } = useCalendar();
	const { Component } = screen;
	const name = __( 'Delivery Dates', 'designorbital-delivery-dates' );

	useEffect( () => {
		const onHashChange = () => {
			setScreen( screenFromHash() );
			window.scrollTo( 0, 0 );
		};
		window.addEventListener( 'hashchange', onHashChange );
		return () => window.removeEventListener( 'hashchange', onHashChange );
	}, [] );

	// Ask before leaving with changes that are not saved. They stay while the
	// user moves between the screens.
	useEffect( () => {
		const warn = ( event ) => hasEdits && event.preventDefault();
		window.addEventListener( 'beforeunload', warn );
		return () => window.removeEventListener( 'beforeunload', warn );
	}, [ hasEdits ] );

	return (
		<div className={ `dodd-app${ isCollapsed ? ' is-collapsed' : '' }` }>
			<div className="dodd-app__sidebar">
				<div className="dodd-app__brand">{ name }</div>
				<nav aria-label={ name }>
					{ NAV.map( ( { heading, items } ) => (
						<div
							className="dodd-app__nav-group"
							key={ items[ 0 ].id }
						>
							{ heading && (
								<h2 className="dodd-app__nav-heading">
									{ heading }
								</h2>
							) }
							{ items.map( ( { id, label, icon } ) => (
								<a
									key={ id }
									href={ `#/${ id }` }
									className="dodd-app__link"
									title={ isCollapsed ? label : undefined }
									aria-label={ label }
									aria-current={
										screen.id === id ? 'page' : undefined
									}
								>
									<Icon icon={ icon } />
									<span className="dodd-app__link-label">
										{ label }
									</span>
								</a>
							) ) }
						</div>
					) ) }
				</nav>
				<Button
					className="dodd-app__collapse"
					icon={ isCollapsed ? chevronRight : chevronLeft }
					label={
						isCollapsed
							? __(
									'Expand sidebar',
									'designorbital-delivery-dates'
								)
							: __(
									'Collapse sidebar',
									'designorbital-delivery-dates'
								)
					}
					aria-expanded={ ! isCollapsed }
					onClick={ () => {
						writeCollapsed( ! isCollapsed );
						setCollapsed( ! isCollapsed );
					} }
				/>
			</div>
			<div className="dodd-app__content">
				<Component />
			</div>
		</div>
	);
}

const container = document.getElementById( 'dodd-settings' );

if ( container ) {
	createRoot( container ).render( <App /> );
}
