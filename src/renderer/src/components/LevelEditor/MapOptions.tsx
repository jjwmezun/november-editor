import { SyntheticEvent } from 'react';
import { BackgroundColorType, LvMap } from '../../../../common/types';
import { convertHexColorToObject } from '../../../../common/palettes';
import { backgroundColorTypeNames } from '../../../../common/background-color';

interface MapOptionsProps {
	paletteNames: readonly string[];
	selectedMap: LvMap;
	updateMap: ( map: LvMap ) => void;
}

const MapOptions = ( props: MapOptionsProps ) => {
	const { paletteNames, selectedMap, updateMap } = props;
	const { backgroundColor, height, palette, width } = selectedMap.getProps();
	const backgroundType = backgroundColor.getType();

	const setWidth = ( width: number ) => updateMap( selectedMap.updateWidth( width ) );
	const setHeight = ( height: number ) => updateMap( selectedMap.updateHeight( height ) );

	const updatePalette = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLSelectElement;
		const paletteIndex = parseInt( target.value );
		updateMap( selectedMap.updatePalette( paletteIndex ) );
	};

	const updateBackgroundColorType = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLSelectElement;
		const value = target.value;
		updateMap( selectedMap.updateBackgroundColor( backgroundColor.updateType( value as BackgroundColorType ) ) );
	};

	const update1stColor = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		const color = convertHexColorToObject( value );
		updateMap( selectedMap.updateBackgroundColor( backgroundColor.update1stColor( color ) ) );
	};

	const update2ndColor = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		const color = convertHexColorToObject( value );
		updateMap( selectedMap.updateBackgroundColor( backgroundColor.update2ndColor( color ) ) );
	};

	return <div>
		<h2>Map options</h2>
		<div>
			<label>
				<span>Width:</span>
				<input type="number" value={ width } onChange={ e => setWidth( parseInt( e.target.value ) ) } />
			</label>
			<label>
				<span>Height:</span>
				<input type="number" value={ height } onChange={ e => setHeight( parseInt( e.target.value ) ) } />
			</label>
			<label>
				<span>Palette:</span>
				<select onChange={ updatePalette } value={ palette }>
					{ paletteNames.map( ( name: string, index: number ) => {
						return <option
							key={ index }
							value={ index }
						>
							{ name }
						</option>;
					} ) }
				</select>
			</label>
		</div>
		<div>
			<h3>Background Color</h3>
			<select value={ backgroundType } onChange={ updateBackgroundColorType }>
				{ Object.keys( BackgroundColorType ).map( ( type, index ) => {
					return <option
						key={ index }
						value={ type }
					>
						{ backgroundColorTypeNames[ type as keyof typeof BackgroundColorType ] }
					</option>;
				} ) }
			</select>
			<input
				type="color"
				value={ backgroundColor.get1stColor().hex() }
				onChange={ update1stColor }
			/>
			{ backgroundType !== BackgroundColorType.flat && <input
				type="color"
				value={ backgroundColor.get2ndColor().hex() }
				onChange={ update2ndColor }
			/> }
		</div>
	</div>;
};

export { MapOptions };
