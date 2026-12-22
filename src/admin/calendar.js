/**
 * The Calendar screen: working days, delivery and holidays, with a live
 * preview.
 */

/**
 * WordPress dependencies
 */
import { Button, Notice, Spinner } from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch } from '@wordpress/data';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import { Delivery, Holidays, Orders } from './sections';
import Preview from './preview';
import useCalendar from './use-calendar';

/**
 * The calendar form.
 *
 * @return {Element} Form.
 */
function CalendarForm() {
	const { calendar, setCalendar, hasEdits, isSaving, hasFailed } =
		useCalendar();
	const { saveEditedEntityRecord } = useDispatch( coreStore );
	const [ notice, setNotice ] = useState( null );

	if ( hasFailed ) {
		return (
			<Notice status="error" isDismissible={ false }>
				{ __(
					'The calendar could not be loaded. Please reload the page.',
					'designorbital-delivery-dates'
				) }
			</Notice>
		);
	}

	if ( ! calendar ) {
		return <Spinner />;
	}

	const update = ( changes ) => {
		setNotice( null );
		setCalendar( { ...calendar, ...changes } );
	};

	// A holiday without its dates cannot be saved.
	const isIncomplete = calendar.holidays.some(
		( { from, to } ) => ! from || ! to
	);

	const save = async () => {
		let saved = false;
		try {
			saved = await saveEditedEntityRecord( 'root', 'site', undefined, {
				throwOnError: true,
			} );
		} catch {
			// The notice below tells it.
		}
		setNotice(
			saved
				? {
						status: 'success',
						text: __(
							'Calendar saved. Every estimate in your shop now uses it.',
							'designorbital-delivery-dates'
						),
					}
				: {
						status: 'error',
						text: __(
							'The calendar could not be saved. Please try again.',
							'designorbital-delivery-dates'
						),
					}
		);
	};

	return (
		<div className="dodd-page">
			<div className="dodd-page__main">
				<Orders calendar={ calendar } onChange={ update } />
				<Delivery calendar={ calendar } onChange={ update } />
				<Holidays calendar={ calendar } onChange={ update } />
				<div className="dodd-save">
					<Button
						__next40pxDefaultSize
						variant="primary"
						onClick={ save }
						disabled={ ! hasEdits || isSaving || isIncomplete }
						accessibleWhenDisabled
						isBusy={ isSaving }
					>
						{ __( 'Save changes', 'designorbital-delivery-dates' ) }
					</Button>
					{ hasEdits && ! isSaving && (
						<span>
							{ isIncomplete
								? __(
										'Fill in or remove the holiday without dates.',
										'designorbital-delivery-dates'
									)
								: __(
										'You have unsaved changes.',
										'designorbital-delivery-dates'
									) }
						</span>
					) }
				</div>
				{ notice && (
					<Notice
						status={ notice.status }
						onRemove={ () => setNotice( null ) }
					>
						{ notice.text }
					</Notice>
				) }
			</div>
			<div className="dodd-page__side">
				<Preview calendar={ calendar } />
			</div>
		</div>
	);
}

/**
 * The Calendar screen.
 *
 * @return {Element} Screen.
 */
export default function Calendar() {
	return (
		<>
			<header className="dodd-app__header">
				<h1>{ __( 'Calendar', 'designorbital-delivery-dates' ) }</h1>
				<p>
					{ __(
						'Your working days, delivery times and holidays. Every estimate in your shop uses them.',
						'designorbital-delivery-dates'
					) }
				</p>
			</header>
			<CalendarForm />
		</>
	);
}
