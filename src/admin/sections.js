/**
 * The three parts of the calendar form.
 */

/**
 * WordPress dependencies
 */
import {
	Button,
	CheckboxControl,
	ExternalLink,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { plus, trash } from '@wordpress/icons';

/**
 * Internal dependencies
 */
import { getNow } from '../shared/estimate';

/**
 * A card with a title and a short explanation.
 *
 * @param {Object}  props          Props.
 * @param {string}  props.title    Title.
 * @param {string}  props.text     Explanation.
 * @param {Element} props.children Fields.
 * @return {Element} Card.
 */
const Section = ( { title, text, children } ) => (
	<section className="dodd-card">
		<h2>{ title }</h2>
		<p className="dodd-card__text">{ text }</p>
		{ children }
	</section>
);

/**
 * A check box for every weekday, starting with the site's first day.
 *
 * @param {Object}                   props          Props.
 * @param {string}                   props.label    Label of the group.
 * @param {number[]}                 props.value    Chosen weekdays.
 * @param {(days: number[]) => void} props.onChange Receives the weekdays.
 * @return {Element} Field.
 */
function Weekdays( { label, value, onChange } ) {
	const { startOfWeek, words } = window.doddEditor;

	return (
		<fieldset className="dodd-weekdays">
			<legend>{ label }</legend>
			<div>
				{ [ 0, 1, 2, 3, 4, 5, 6 ]
					.map( ( index ) => ( index + startOfWeek ) % 7 )
					.map( ( day ) => (
						<CheckboxControl
							__nextHasNoMarginBottom
							key={ day }
							label={ words.l[ day ] }
							checked={ value.includes( day ) }
							onChange={ ( isChecked ) =>
								onChange(
									isChecked
										? [ ...value, day ].sort()
										: value.filter(
												( other ) => other !== day
											)
								)
							}
						/>
					) ) }
			</div>
		</fieldset>
	);
}

/**
 * A number of days.
 *
 * @param {Object}                 props          Props.
 * @param {string}                 props.label    Label.
 * @param {string}                 props.help     Help text.
 * @param {number}                 props.value    Days.
 * @param {(days: number) => void} props.onChange Receives the days.
 * @return {Element} Field.
 */
function Days( { label, help, value, onChange } ) {
	const { maxDays } = window.doddEditor;

	return (
		<TextControl
			__next40pxDefaultSize
			__nextHasNoMarginBottom
			type="number"
			min={ 0 }
			max={ maxDays }
			label={ label }
			help={ help }
			value={ String( value ) }
			onChange={ ( text ) =>
				onChange(
					Math.min(
						maxDays,
						Math.max( 0, parseInt( text, 10 ) || 0 )
					)
				)
			}
		/>
	);
}

/**
 * Orders: working days, cut-off time and preparation.
 *
 * @param {Object}                    props          Props.
 * @param {Object}                    props.calendar Shop calendar.
 * @param {(changes: Object) => void} props.onChange Receives the changes.
 * @return {Element} Card.
 */
export function Orders( { calendar, onChange } ) {
	const { generalUrl } = window.doddEditor;

	return (
		<Section
			title={ __( 'Your working days', 'designorbital-delivery-dates' ) }
			text={ __(
				'The days you prepare and send orders. Orders on other days wait for the next working day.',
				'designorbital-delivery-dates'
			) }
		>
			<Weekdays
				label={ __( 'We work on', 'designorbital-delivery-dates' ) }
				value={ calendar.workingDays }
				onChange={ ( workingDays ) => onChange( { workingDays } ) }
			/>
			<ToggleControl
				__nextHasNoMarginBottom
				label={ __(
					'Use a cut-off time',
					'designorbital-delivery-dates'
				) }
				help={ __(
					'Orders from this time on count from the next working day.',
					'designorbital-delivery-dates'
				) }
				checked={ calendar.cutOff !== '' }
				onChange={ ( isOn ) =>
					onChange( { cutOff: isOn ? '14:00' : '' } )
				}
			/>
			<div className="dodd-fields">
				{ calendar.cutOff !== '' && (
					<div>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							type="time"
							label={ __(
								'Cut-off time',
								'designorbital-delivery-dates'
							) }
							value={ calendar.cutOff }
							onChange={ ( cutOff ) =>
								cutOff && onChange( { cutOff } )
							}
						/>
						<ExternalLink href={ generalUrl }>
							{ __(
								'Change the time zone',
								'designorbital-delivery-dates'
							) }
						</ExternalLink>
					</div>
				) }
				<Days
					label={ __(
						'Days to prepare an order',
						'designorbital-delivery-dates'
					) }
					help={ __(
						'0 means you send it the same day.',
						'designorbital-delivery-dates'
					) }
					value={ calendar.preparationDays }
					onChange={ ( preparationDays ) =>
						onChange( { preparationDays } )
					}
				/>
			</div>
		</Section>
	);
}

/**
 * Delivery: how long the carrier takes, and the days it delivers.
 *
 * @param {Object}                    props          Props.
 * @param {Object}                    props.calendar Shop calendar.
 * @param {(changes: Object) => void} props.onChange Receives the changes.
 * @return {Element} Card.
 */
export function Delivery( { calendar, onChange } ) {
	const { transitMin, transitMax } = calendar;

	return (
		<Section
			title={ __( 'Delivery', 'designorbital-delivery-dates' ) }
			text={ __(
				'How long a parcel is on its way, and the days your carrier delivers. Only those days are counted.',
				'designorbital-delivery-dates'
			) }
		>
			<div className="dodd-fields">
				<Days
					label={ __(
						'Fastest delivery, in days',
						'designorbital-delivery-dates'
					) }
					value={ transitMin }
					onChange={ ( days ) =>
						onChange( {
							transitMin: days,
							transitMax: Math.max( days, transitMax ),
						} )
					}
				/>
				<Days
					label={ __(
						'Slowest delivery, in days',
						'designorbital-delivery-dates'
					) }
					value={ transitMax }
					onChange={ ( days ) =>
						onChange( {
							transitMin: Math.min( days, transitMin ),
							transitMax: days,
						} )
					}
				/>
			</div>
			<Weekdays
				label={ __(
					'The carrier delivers on',
					'designorbital-delivery-dates'
				) }
				value={ calendar.deliveryDays }
				onChange={ ( deliveryDays ) => onChange( { deliveryDays } ) }
			/>
		</Section>
	);
}

/**
 * Holidays: days without work or delivery.
 *
 * @param {Object}                    props          Props.
 * @param {Object}                    props.calendar Shop calendar.
 * @param {(changes: Object) => void} props.onChange Receives the changes.
 * @return {Element} Card.
 */
export function Holidays( { calendar, onChange } ) {
	const { maxHolidays, timezone, offset } = window.doddEditor;
	const { holidays } = calendar;
	const today = getNow( timezone, offset ).date;
	const addButton = useRef();

	const change = ( index, dates ) =>
		onChange( {
			holidays: holidays.map( ( holiday, other ) =>
				other === index ? { ...holiday, ...dates } : holiday
			),
		} );

	return (
		<Section
			title={ __( 'Holidays', 'designorbital-delivery-dates' ) }
			text={ __(
				'Days when nothing is prepared or delivered, such as public holidays or your vacation.',
				'designorbital-delivery-dates'
			) }
		>
			{ holidays.length === 0 && (
				<p className="dodd-empty">
					{ __( 'No holidays yet.', 'designorbital-delivery-dates' ) }
				</p>
			) }
			{ holidays.map( ( { from, to }, index ) => (
				<div className="dodd-holiday" key={ index }>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						type="date"
						label={ __(
							'First day',
							'designorbital-delivery-dates'
						) }
						value={ from }
						onChange={ ( value ) =>
							// One day by default; the last day never comes first.
							change( index, {
								from: value,
								to: ! to || to < value ? value : to,
							} )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						type="date"
						label={ __(
							'Last day',
							'designorbital-delivery-dates'
						) }
						min={ from }
						value={ to }
						onChange={ ( value ) => change( index, { to: value } ) }
					/>
					<Button
						__next40pxDefaultSize
						icon={ trash }
						isDestructive
						label={ __(
							'Remove holiday',
							'designorbital-delivery-dates'
						) }
						onClick={ () => {
							onChange( {
								holidays: holidays.filter(
									( holiday, other ) => other !== index
								),
							} );
							addButton.current?.focus();
						} }
					/>
					{ to && to < today && (
						<span className="dodd-holiday__past">
							{ __( 'Past', 'designorbital-delivery-dates' ) }
						</span>
					) }
				</div>
			) ) }
			<Button
				__next40pxDefaultSize
				ref={ addButton }
				icon={ plus }
				variant="secondary"
				disabled={ holidays.length >= maxHolidays }
				accessibleWhenDisabled
				onClick={ () =>
					onChange( {
						holidays: [ ...holidays, { from: '', to: '' } ],
					} )
				}
			>
				{ __( 'Add holiday', 'designorbital-delivery-dates' ) }
			</Button>
		</Section>
	);
}
