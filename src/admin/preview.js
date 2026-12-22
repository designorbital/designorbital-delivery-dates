/**
 * WordPress dependencies
 */
import { useEffect, useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import { getNow } from '../shared/estimate';
import { getCurrentText } from '../shared/editor-data';

/**
 * What a customer who orders now would see, also before the changes are saved.
 *
 * @param {Object} props          Props.
 * @param {Object} props.calendar Shop calendar.
 * @return {Element} Card.
 */
export default function Preview( { calendar } ) {
	const [ , tick ] = useState( 0 );

	// Follows the clock, so the cut-off time counts.
	useEffect( () => {
		const timer = setInterval(
			() => tick( ( count ) => count + 1 ),
			30000
		);
		return () => clearInterval( timer );
	}, [] );

	const { timezone, offset, zone } = window.doddEditor;
	const text = ( type ) =>
		getCurrentText( { type, range: true, format: 'D, M j' }, calendar );
	const steps = [
		[ __( 'Ordered', 'designorbital-delivery-dates' ), text( 'order' ) ],
		[ __( 'Ships', 'designorbital-delivery-dates' ), text( 'ships' ) ],
		[
			__( 'Delivered', 'designorbital-delivery-dates' ),
			text( 'delivery' ),
		],
	];

	return (
		<section className="dodd-card dodd-preview">
			<h2>
				{ __(
					'If a customer orders now',
					'designorbital-delivery-dates'
				) }
			</h2>
			<div aria-live="polite">
				{ steps[ 2 ][ 1 ] ? (
					<dl>
						{ steps.map( ( [ label, date ] ) => (
							<div key={ label }>
								<dt>{ label }</dt>
								<dd>{ date }</dd>
							</div>
						) ) }
					</dl>
				) : (
					<p className="dodd-preview__empty">
						{ __(
							'No estimate: choose at least one working day and one delivery day.',
							'designorbital-delivery-dates'
						) }
					</p>
				) }
			</div>
			<p className="dodd-preview__time">
				{ sprintf(
					/* translators: 1: time, such as 14:05. 2: time zone, such as Europe/London. */
					__(
						'Shop time: %1$s (%2$s)',
						'designorbital-delivery-dates'
					),
					getNow( timezone, offset ).time,
					zone
				) }
			</p>
		</section>
	);
}
