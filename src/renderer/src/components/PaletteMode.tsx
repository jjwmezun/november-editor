import { ReactElement, SyntheticEvent, useState } from 'react';
import { Color, Palette, PaletteList, PaletteModeProps, PaletteSystem, PaletteType, Text } from '../../../common/types';
import { convertHexColorToObject } from '../../../common/palettes';
import { toTitleCase } from '../../../common/utils';

interface PaletteTableRowProps {
	key: number,
	index: number,
	palette: Palette;
	paletteType: PaletteType,
	removePalette: ( () => void ) | null;
	selectedColor: number | null;
	selectColor: ( index:number ) => void;
	setText: ( text: Text ) => void;
	text: Text;
}

interface PaletteTableColColorProps {
	key: number,
	color: Color;
	index: number;
	selectedColor: number | null;
	selectColor: ( index:number ) => void;
}

const PaletteTableColColor = ( props: PaletteTableColColorProps ): ReactElement => {
	const { color, index, selectedColor, selectColor } = props;

	const n: number = index + 1;
	const className = `palettes__color-selector${ selectedColor === n ? ` palettes__color-selector--selected` : `` }`;
	return <td
		className={ className }
		style={ { backgroundColor: color.rgba() } }
		onClick={ () => selectColor( n ) }
	/>;
};

const PaletteTableRow = ( props: PaletteTableRowProps ): ReactElement => {
	const { index, palette, paletteType, removePalette, selectedColor, selectColor, setText, text } = props;
	const removeButtonProps = removePalette === null
		? { disabled: true }
		: { onClick: removePalette };

	const updateName = ( event: SyntheticEvent<HTMLInputElement> ): void => {
		const target = event.target as HTMLInputElement;
		const newName = target.value.toUpperCase();

		setText(
			paletteType === `overworld`
				? text.updatePaletteNameOverworld( index, newName )
				: text.updatePaletteNameMain( index, newName ),
		);
	};

	const name = paletteType === `overworld` ? text.getPaletteNameOverworld( index ) : text.getPaletteNameMain( index );

	return <tr>
		<td>
			<input
				type="text"
				value={ name }
				onChange={ updateName }
			/>
		</td>
		<>
			{ palette.mapColors( ( color, index ) => <PaletteTableColColor
				key={ index }
				color={ color }
				index={ index }
				selectedColor={ selectedColor }
				selectColor={ selectColor }
			/>, true ) }
		</>
		<td>
			<button { ...removeButtonProps }>
				Remove Palette
			</button>
		</td>
	</tr>;
};

const PaletteMode = ( props: PaletteModeProps ): ReactElement => {
	const { exitMode, palettes, updatePalette, setText, text } = props;
	const [ selectedPaletteType, setSelectedPaletteType ] = useState<keyof PaletteSystem | null>( null );
	const [ selectedPalette, setSelectedPalette ] = useState<number | null>( null );
	const [ selectedColor, setSelectedColor ] = useState<number | null>( null );

	// eslint-disable-next-line max-len
	const generateSelectedColorUpdater = ( name: keyof PaletteSystem ) => ( event: SyntheticEvent<HTMLInputElement> ): void => {
		if ( selectedPalette === null || selectedColor === null ) {
			return;
		}

		const target = event.target as HTMLInputElement;
		const newColor = target.value;
		updatePalette(
			name,
			palettes[ name ].updatePalette(
				selectedPalette,
				palettes[ name ]
					.nth( selectedPalette )
					.updateColor( selectedColor, convertHexColorToObject( newColor ) ),
			),
		);
	};

	const generatePaletteRemover = (
		name: PaletteType,
		paletteList: PaletteList,
		index: number,
	) => ( paletteList.getLength() === 1
		? null
		: () => {
			setSelectedPalette( null );
			setSelectedColor( null );
			updatePalette( name, paletteList.removePalette( index ) );
			setText(
				name === `overworld`
					? text.removePaletteNameOverworld( index )
					: text.removePaletteNameMain( index ),
			);
		} );

	const generatePaletteAdder = ( name: PaletteType, paletteList: PaletteList ) => () => {
		updatePalette( name, paletteList.addBlankPalette() );
		setText(
			name === `overworld`
				? text.addPaletteNameOverworld()
				: text.addPaletteNameMain(),
		);
	};

	return <div>
		<h2>Palettes</h2>
		{ Object.entries( palettes ).map( ( [ name, paletteList ] ) => <div key={ name }>
			<h3>{ toTitleCase( name ) }</h3>
			<table>
				<tbody>
					{ paletteList.map( ( palette: Palette, index: number ) => <PaletteTableRow
						key={ index }
						index={ index }
						palette={ palette }
						paletteType={ name as PaletteType }
						removePalette={ generatePaletteRemover( name as PaletteType, paletteList, index ) }
						selectedColor={
							name === selectedPaletteType && index === selectedPalette ? selectedColor : null
						}
						selectColor={ ( color:number ) => {
							setSelectedPaletteType( name as keyof PaletteSystem );
							setSelectedPalette( index );
							setSelectedColor( color );
						} }
						setText={ setText }
						text={ text }
					/> ) }
				</tbody>
			</table>
			<div>
				<button
					onClick={ generatePaletteAdder( name as PaletteType, paletteList ) }
				>
					Add Palette
				</button>
			</div>
		</div> ) }
		{ selectedPaletteType !== null && selectedPalette !== null && selectedColor !== null && <div>
			<div
				className="palettes__selected-color-display"
				style={
					{
						backgroundColor:
							palettes[ selectedPaletteType ].nth( selectedPalette ).nthColor( selectedColor ).rgba(),
					}
				}
			/>
			<div>
				<input
					type="color"
					onChange={ generateSelectedColorUpdater( selectedPaletteType ) }
					value={ palettes[ selectedPaletteType ].nth( selectedPalette ).nthColor( selectedColor ).hex() }
				/>
			</div>
		</div> }
		<div>
			<button onClick={ exitMode }>Exit</button>
		</div>
	</div>;
};

export default PaletteMode;
