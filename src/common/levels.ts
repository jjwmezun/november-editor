import { createObject, getBlockTypeFactory } from './objects';
import { getDataTypeSize, getByteFromBits, getTotalBytes, getBitFromNumber } from './bytes';
import { createGoal, goals } from './goals';
import { encodeText, decodeText } from './text';
import {
	BackgroundColor,
	BlendMode,
	ByteBlock,
	DataType,
	Goal,
	Layer,
	LayerList,
	LayerType,
	Level,
	LevelData,
	LevelHeader,
	LvMap,
	LvMapByteProps,
	LvMapProps,
	MapObject,
	MapObjectArgs,
	ObjectType,
} from './types';
import { maxLayers } from './constants';
import {
	convertBackgroundColorByteToType,
	convertBackgroundColorTypeToByte,
	createBackgroundColor,
	createDefaultBackgroundColor,
} from './background-color';
import { decodeColor } from './palettes';

const blendModeNames = Object.freeze( {
	[ BlendMode.normal ]: `Normal`,
	[ BlendMode.lighten ]: `Lighten`,
	[ BlendMode.screen ]: `Screen`,
	[ BlendMode.dodge ]: `Dodge`,
	[ BlendMode.addition ]: `Addition`,
	[ BlendMode.darken ]: `Darken`,
	[ BlendMode.multiply ]: `Multiply`,
	[ BlendMode.burn ]: `Burn`,
	[ BlendMode.linearBurn ]: `Linear Burn`,
	[ BlendMode.overlay ]: `Overlay`,
	[ BlendMode.softLight ]: `Soft Light`,
	[ BlendMode.hardLight ]: `Hard Light`,
	[ BlendMode.vividLight ]: `Vivid Light`,
	[ BlendMode.pinLight ]: `Pin Light`,
	[ BlendMode.linearLight ]: `Linear Light`,
	[ BlendMode.hardMix ]: `Hard Mix`,
	[ BlendMode.difference ]: `Difference`,
	[ BlendMode.exclusion ]: `Exclusion`,
	[ BlendMode.subtract ]: `Subtract`,
	[ BlendMode.grainExtract ]: `Grain Extract`,
	[ BlendMode.grainMerge ]: `Grain Merge`,
	[ BlendMode.divide ]: `Divide`,
} );

const generateDataList = (
	width: number = 0,
	height: number = 0,
	palette: number = 0,
	backgroundColor: BackgroundColor = createDefaultBackgroundColor(),
): ByteBlock[] => {
	return [
		{ type: DataType.Uint16, value: width },
		{ type: DataType.Uint16, value: height },
		{ type: DataType.Uint8, value: palette },
		{ type: DataType.Uint8, value: convertBackgroundColorTypeToByte( backgroundColor.getType() ) },
		backgroundColor.get1stColor().encode(),
		backgroundColor.get2ndColor().encode(),
	];
};

const getDataFromMapHeader = ( view: DataView ): LvMapByteProps => {
	const width = view.getUint16( 0 );
	const height = view.getUint16( 2 );
	const palette = view.getUint8( 4 );
	const backgroundColorType = view.getUint8( 5 );
	const backgroundColor1stColorBytes = [ view.getUint8( 6 ), view.getUint8( 7 ) ];
	const backgroundColor1stColor = decodeColor( new Uint8Array( backgroundColor1stColorBytes ) );
	const backgroundColor2ndColorBytes = [ view.getUint8( 8 ), view.getUint8( 9 ) ];
	const backgroundColor2ndColor = decodeColor( new Uint8Array( backgroundColor2ndColorBytes ) );
	const backgroundColor = createBackgroundColor(
		convertBackgroundColorByteToType( backgroundColorType ),
		backgroundColor1stColor,
		backgroundColor2ndColor,
	);
	return {
		backgroundColor,
		width,
		height,
		palette,
	};
};

const getMapHeaderSize = () => generateDataList().reduce( ( acc, { type } ) => acc + getDataTypeSize( type ), 0 );

const layerTypeNames = Object.freeze( {
	[ LayerType.empty ]: `Empty`,
	[ LayerType.image ]: `Image`,
	[ LayerType.rain ]: `Rain`,
	[ LayerType.snow ]: `Snow`,
} );

const convertByteToBlendMode = ( byte: number ): BlendMode => {
	const blendModes = Object.values( BlendMode );
	if ( byte < 0 || byte >= blendModes.length ) {
		throw new Error( `Invalid blend mode byte: ${ byte }` );
	}
	return blendModes[ byte ];
};

const convertBlendModeToByte = ( blendMode: BlendMode ): number => {
	const blendModes = Object.values( BlendMode );
	const index = blendModes.indexOf( blendMode );
	if ( index === -1 ) {
		throw new Error( `Invalid blend mode: ${ blendMode }` );
	}
	return index;
};

const convertLayerTypeToByte = ( type: LayerType ): number => {
	switch ( type ) {
		case LayerType.empty:
			return 0;
		case LayerType.image:
			return 1;
		case LayerType.rain:
			return 2;
		case LayerType.snow:
			return 3;
		default:
			throw new Error( `Invalid layer type: ${ type }` );
	}
};

const convertByteToLayerType = ( byte: number ): LayerType => {
	switch ( byte ) {
		case 0:
			return LayerType.empty;
		case 1:
			return LayerType.image;
		case 2:
			return LayerType.rain;
		case 3:
			return LayerType.snow;
		default:
			throw new Error( `Invalid layer type byte: ${ byte }` );
	}
};

const createImageLayer = (
	graphics: number = 0,
	scrollX: number = 1.0,
	scrollY: number = 1.0,
	offsetX: number = 0,
	offsetY: number = 0,
	repeatX: boolean = true,
	repeatY: boolean = true,
	alpha: number = 1.0,
	moveX: number = 0,
	moveY: number = 0,
	blendMode: BlendMode = BlendMode.normal,
): Layer => {
	return createLayer(
		LayerType.image,
		{
			graphics,
			offsetX,
			offsetY,
			repeatX,
			repeatY,
			scrollX,
			scrollY,
			alpha,
			moveX,
			moveY,
			blendMode,
		},
	);
};

const createBlockLayer = ( type: LayerType, objects: MapObject[] = [], scrollX: number = 1.0 ): Layer => {
	return createLayer(
		type,
		{
			objects,
			scrollX,
		},
	);
};

const createLayerList = ( l1: Layer, l2: Layer, l3: Layer, l4: Layer ): LayerList => {
	const layers = [ l1, l2, l3, l4 ];
	return {
		forEach: ( callback: ( layer: Layer, index: number ) => void ) => layers.forEach( callback ),
		get: ( index: number ) => {
			if ( index < 0 || index >= layers.length ) {
				throw new Error( `Invalid layer index: ${ index }` );
			}
			return layers[ index ];
		},
		map<T>( callback: ( layer: Layer, index: number ) => T ): T[] {
			return layers.map( callback );
		},
		set: ( index: number, layer: Layer ) => {
			if ( index < 0 || index >= layers.length ) {
				throw new Error( `Invalid layer index: ${ index }` );
			}
			const newLayers = [ ...layers ];
			newLayers[ index ] = layer;
			return createLayerList( newLayers[ 0 ], newLayers[ 1 ], newLayers[ 2 ], newLayers[ 3 ] );
		},
	};
};

const createDefaultLayerList = (): LayerList => createLayerList(
	createEmptyLayer(),
	createEmptyLayer(),
	createEmptyLayer(),
	createEmptyLayer(),
);

const createEmptyLayer = (): Layer => createLayer( LayerType.empty );

const createLayer = (
	type: LayerType = LayerType.empty,
	data: object | null = null,
): Layer => {
	return Object.freeze( {
		changeType: ( newType: LayerType ) => {
			switch ( newType ) {
				case ( LayerType.image ): {
					const newData = {
						alpha: 1.0,
						blendMode: BlendMode.normal,
						graphics: 0,
						moveX: 0,
						moveY: 0,
						offsetX: 0,
						offsetY: 0,
						repeatX: true,
						repeatY: true,
						scrollX: 1.0,
						scrollY: 1.0,
						...data,
					};
					return createLayer( newType, newData );
				}
				break;
				default: {
					const newData = { ...data };
					return createLayer( newType, newData );
				}
				break;
			}
		},
		getType: () => type,
		getImageData: () => {
			if ( type !== LayerType.image ) {
				throw new Error( `Layer of type ${ type } does not have image data.` );
			}
			return Object.freeze( {
				changeAlpha: ( newAlpha: number ) => {
					const newData = {
						...data,
						alpha: newAlpha,
					};
					return createLayer( type, newData );
				},
				changeBlendMode: ( newBlendMode: BlendMode ) => {
					const newData = {
						...data,
						blendMode: newBlendMode,
					};
					return createLayer( type, newData );
				},
				changeGraphics: ( newGraphics: number ) => {
					const newData = {
						...data,
						graphics: newGraphics,
					};
					return createLayer( type, newData );
				},
				changeMoveX: ( newMoveX: number ) => {
					const newData = {
						...data,
						moveX: newMoveX,
					};
					return createLayer( type, newData );
				},
				changeMoveY: ( newMoveY: number ) => {
					const newData = {
						...data,
						moveY: newMoveY,
					};
					return createLayer( type, newData );
				},
				changeOffsetX: ( newOffsetX: number ) => {
					const newData = {
						...data,
						offsetX: newOffsetX,
					};
					return createLayer( type, newData );
				},
				changeOffsetY: ( newOffsetY: number ) => {
					const newData = {
						...data,
						offsetY: newOffsetY,
					};
					return createLayer( type, newData );
				},
				changeRepeatX: ( newRepeatX: boolean ) => {
					const newData = {
						...data,
						repeatX: newRepeatX,
					};
					return createLayer( type, newData );
				},
				changeRepeatY: ( newRepeatY: boolean ) => {
					const newData = {
						...data,
						repeatY: newRepeatY,
					};
					return createLayer( type, newData );
				},
				changeScrollX: ( newScrollX: number ) => {
					const newData = {
						...data,
						scrollX: newScrollX,
					};
					return createLayer( type, newData );
				},
				changeScrollY: ( newScrollY: number ) => {
					const newData = {
						...data,
						scrollY: newScrollY,
					};
					return createLayer( type, newData );
				},
				getAlpha: () => {
					if ( data === null || ! ( `alpha` in data ) || typeof data.alpha !== `number` ) {
						throw new Error( `Image layer data does not have alpha.` );
					}
					return data.alpha;
				},
				getBlendMode: () => {
					if ( data === null || ! ( `blendMode` in data ) || typeof data.blendMode !== `string` ) {
						throw new Error( `Image layer data does not have blendMode.` );
					}
					return data.blendMode as BlendMode;
				},
				getGraphics: () => {
					if ( data === null || ! ( `graphics` in data ) || typeof data.graphics !== `number` ) {
						throw new Error( `Image layer data does not have graphics.` );
					}
					return data.graphics;
				},
				getMoveX: () => {
					if ( data === null || ! ( `moveX` in data ) || typeof data.moveX !== `number` ) {
						throw new Error( `Image layer data does not have moveX.` );
					}
					return data.moveX;
				},
				getMoveY: () => {
					if ( data === null || ! ( `moveY` in data ) || typeof data.moveY !== `number` ) {
						throw new Error( `Image layer data does not have moveY.` );
					}
					return data.moveY;
				},
				getOffsetX: () => {
					if ( data === null || ! ( `offsetX` in data ) || typeof data.offsetX !== `number` ) {
						throw new Error( `Image layer data does not have offsetX.` );
					}
					return data.offsetX;
				},
				getOffsetY: () => {
					if ( data === null || ! ( `offsetY` in data ) || typeof data.offsetY !== `number` ) {
						throw new Error( `Image layer data does not have offsetY.` );
					}
					return data.offsetY;
				},
				getRepeatX: () => {
					if ( data === null || ! ( `repeatX` in data ) || typeof data.repeatX !== `boolean` ) {
						throw new Error( `Image layer data does not have repeatX.` );
					}
					return data.repeatX;
				},
				getRepeatY: () => {
					if ( data === null || ! ( `repeatY` in data ) || typeof data.repeatY !== `boolean` ) {
						throw new Error( `Image layer data does not have repeatY.` );
					}
					return data.repeatY;
				},
				getScrollX: () => {
					if ( data === null || ! ( `scrollX` in data ) || typeof data.scrollX !== `number` ) {
						throw new Error( `Image layer data does not have scrollX.` );
					}
					return data.scrollX;
				},
				getScrollY: () => {
					if ( data === null || ! ( `scrollY` in data ) || typeof data.scrollY !== `number` ) {
						throw new Error( `Image layer data does not have scrollY.` );
					}
					return data.scrollY;
				},
			} );
		},
		toJSON: () => ( {
			type,
			data,
		} ),
	} );
};

const createLevel = (
	name: string = `Unnamed Level`,
	goal: Goal = createGoal( 0 ),
	maps: ArrayBuffer[] = [ generateDataBytes( createMap() ) ],
	ptsScore: number = 0,
	timeScoreMinutes: number = 0,
	timeScoreSeconds: number = 0,
): Level => {
	return Object.freeze( {
		getGoal: () => goal,
		getPtsScore: () => ptsScore,
		getTimeScoreMinutes: () => timeScoreMinutes,
		getTimeScoreSeconds: () => timeScoreSeconds,
		getMaps: () => maps,
		getName: () => name,
		getProps: () => ( { name, goal, maps, ptsScore, timeScoreMinutes, timeScoreSeconds } ),
		toJSON: () => ( {
			name,
			goal: goal.toJSON(),
			maps: maps.map( map => transformMapDataToObject( map ).toJSON() ),
			ptsScore,
			timeScore: {
				minutes: timeScoreMinutes,
				seconds: timeScoreSeconds,
			},
		} ),
		updateGoal: ( newGoal: Goal ) => createLevel(
			name,
			newGoal,
			maps,
			ptsScore,
			timeScoreMinutes,
			timeScoreSeconds,
		),
		updateMaps: ( newMaps: ArrayBuffer[] ) => createLevel(
			name,
			goal,
			newMaps,
			ptsScore,
			timeScoreMinutes,
			timeScoreSeconds,
		),
		updateName: ( newName: string ) => createLevel( newName,
			goal,
			maps,
			ptsScore,
			timeScoreMinutes,
			timeScoreSeconds ),
		updatePtsScore: ( newPtsScore: number ) => createLevel(
			name,
			goal,
			maps,
			newPtsScore,
			timeScoreMinutes,
			timeScoreSeconds,
		),
		updateTimeScoreMinutes: ( newTimeScoreMinutes: number ) => createLevel(
			name,
			goal,
			maps,
			ptsScore,
			newTimeScoreMinutes,
			timeScoreSeconds,
		),
		updateTimeScoreSeconds: ( newTimeScoreSeconds: number ) => createLevel(
			name,
			goal,
			maps,
			ptsScore,
			timeScoreMinutes,
			newTimeScoreSeconds,
		),
	} );
};

const createMap = (
	width: number = 20,
	height: number = 20,
	palette: number = 0,
	blocks: MapObject[] = [],
	sprites: MapObject[] = [],
	backgroundLayers: LayerList = createDefaultLayerList(),
	foregroundLayers: LayerList = createDefaultLayerList(),
	backgroundColor: BackgroundColor = createDefaultBackgroundColor(),
): LvMap => {
	return Object.freeze( {
		addBlock: ( o: MapObjectArgs ) => createMap(
			width,
			height,
			palette,
			[ ...blocks, createObject( o ) ],
			sprites,
			backgroundLayers,
			foregroundLayers,
			backgroundColor,
		),
		addSprite: ( o: MapObjectArgs ) => createMap(
			width,
			height,
			palette,
			blocks,
			[ ...sprites, createObject( o ) ],
			backgroundLayers,
			foregroundLayers,
			backgroundColor,
		),
		getBackgroundColor: () => backgroundColor,
		getBlocks: () => blocks,
		getHeightBlocks: () => height,
		getHeightPixels: () => height * 16,
		getProps: (): LvMapProps => ( {
			backgroundColor,
			backgroundLayers,
			blocks,
			foregroundLayers,
			height,
			palette,
			sprites,
			width,
		} ),
		getSprites: () => sprites,
		getWidthBlocks: () => width,
		getWidthPixels: () => width * 16,
		removeBlock: ( index: number ) => createMap(
			width,
			height,
			palette,
			[ ...blocks.slice( 0, index ), ...blocks.slice( index + 1 ) ],
			sprites,
			backgroundLayers,
			foregroundLayers,
			backgroundColor,
		),
		removeSprite: ( index: number ) => createMap(
			width,
			height,
			palette,
			blocks,
			[ ...sprites.slice( 0, index ), ...sprites.slice( index + 1 ) ],
			backgroundLayers,
			foregroundLayers,
			backgroundColor,
		),
		toJSON: () => ( {
			backgroundColor: backgroundColor.toJSON(),
			backgroundLayers: backgroundLayers.map( layer => layer.toJSON() ),
			blocks,
			foregroundLayers: foregroundLayers.map( layer => layer.toJSON() ),
			height,
			palette,
			sprites,
			width,
		} ),
		updateBackgroundColor: ( newBackgroundColor: BackgroundColor ) => createMap(
			width,
			height,
			palette,
			blocks,
			sprites,
			backgroundLayers,
			foregroundLayers,
			newBackgroundColor,
		),
		updateBackgroundLayer: ( index: number, newLayer: Layer ) => createMap(
			width,
			height,
			palette,
			blocks,
			sprites,
			backgroundLayers.set( index, newLayer ),
			foregroundLayers,
			backgroundColor,
		),
		updateBlock: ( index: number, o: MapObjectArgs ) => {
			const newBlocks = [ ...blocks ];
			newBlocks[ index ] = newBlocks[ index ].update( o );
			return createMap(
				width,
				height,
				palette,
				newBlocks,
				sprites,
				backgroundLayers,
				foregroundLayers,
				backgroundColor,
			);
		},
		updateForegroundLayer: ( index: number, newLayer: Layer ) => createMap(
			width,
			height,
			palette,
			blocks,
			sprites,
			backgroundLayers,
			foregroundLayers.set( index, newLayer ),
			backgroundColor,
		),
		updateHeight: ( newHeight: number ) => {
			return createMap(
				width,
				newHeight,
				palette,
				blocks,
				sprites,
				backgroundLayers,
				foregroundLayers,
				backgroundColor,
			);
		},
		updatePalette: ( newPalette: number ) => {
			return createMap(
				width,
				height,
				newPalette,
				blocks,
				sprites,
				backgroundLayers,
				foregroundLayers,
				backgroundColor,
			);
		},
		updateSprite: ( index: number, o: MapObjectArgs ) => {
			const newSprites = [ ...sprites ];
			newSprites[ index ] = newSprites[ index ].update( o );
			return createMap(
				width,
				height,
				palette,
				blocks,
				newSprites,
				backgroundLayers,
				foregroundLayers,
				backgroundColor,
			);
		},
		updateWidth: ( newWidth: number ) => {
			return createMap(
				newWidth,
				height,
				palette,
				blocks,
				sprites,
				backgroundLayers,
				foregroundLayers,
				backgroundColor,
			);
		},
	} );
};

const createRainLayer = (): Layer => createLayer( LayerType.rain, {} );
const createSnowLayer = (): Layer => createLayer( LayerType.snow, {} );

const transformObjectDataToObject = (
	view: DataView,
	i: number,
	objects: MapObject[],
	factoryType: ObjectType,
): number => {
	let objectType = 0;
	let state = `readingType`;
	while ( state !== `done` ) {
		if ( state === `readingType` ) {
			objectType = view.getUint16( i );

			// If type is terminator, move to next layer.
			if ( objectType === 0xFFFF ) {
				state = `done`;
			} else { // Otherwise, interpret bytes as type for next object.
				state = `readingObjectData`;
			}
			i += 2; // Move to bytes after type.
		} else {
			// Initialize object with type’s default.
			const typeFactory = getBlockTypeFactory( factoryType );
			const object = typeFactory[ objectType ].create( 0, 0, 0 );

			// Go thru each object data type, read from buffer, then move forward bytes read.
			const data = typeFactory[ objectType ].exportData;
			data.forEach( ( { type, key } ) => {
				object[ key ] = view[ `get${ type }` ]( i );
				i += getDataTypeSize( type );
			} );
			objects.push( createObject( { ...object, type: objectType } ) );

			// Since object has been fully read, try reading the next object’s type.
			state = `readingType`;
		}
	}
	return i;
};

interface LayerTransformData {
	layer: Layer,
	i: number,
}

const transformLayerDataToLayer = ( view: DataView, i: number ): LayerTransformData => {
	const layerType = convertByteToLayerType( view.getUint8( i ) );
	i += 1;

	switch ( layerType ) {
		case LayerType.empty: {
			return Object.freeze( {
				layer: createEmptyLayer(),
				i,
			} );
		} break;
		case LayerType.image: {
			const graphics = view.getUint8( i );
			i += 1;
			const scrollX = view.getFloat32( i );
			i += 4;
			const scrollY = view.getFloat32( i );
			i += 4;
			const offsetX = view.getFloat32( i );
			i += 4;
			const offsetY = view.getFloat32( i );
			i += 4;
			const repeatByte = view.getUint8( i );
			i += 1;
			const repeatX = getBitFromNumber( repeatByte, 7 ) !== 0;
			const repeatY = getBitFromNumber( repeatByte, 6 ) !== 0;
			const alpha = view.getUint8( i );
			i += 1;
			const moveX = view.getFloat32( i );
			i += 4;
			const moveY = view.getFloat32( i );
			i += 4;
			const blendMode = convertByteToBlendMode( view.getUint8( i ) );
			i += 1;
			return Object.freeze( {
				layer: createImageLayer(
					graphics,
					scrollX,
					scrollY,
					offsetX,
					offsetY,
					repeatX,
					repeatY,
					alpha / 255,
					moveX,
					moveY,
					blendMode,
				),
				i,
			} );
		} break;
		case LayerType.rain: {
			return Object.freeze( {
				layer: createRainLayer(),
				i,
			} );
		} break;
		case LayerType.snow: {
			return Object.freeze( {
				layer: createSnowLayer(),
				i,
			} );
		} break;
	}
};

const transformMapDataToObject = ( data: ArrayBuffer ): LvMap => {
	const view = new DataView( data );

	// Read width and height from buffer.
	const { backgroundColor, height, palette, width } = getDataFromMapHeader( view );

	const blocks: MapObject[] = [];
	const sprites: MapObject[] = [];

	// Read block data.
	let i = getMapHeaderSize(); // Initialize to bytes after width, height, palette, & layer count.
	i = transformObjectDataToObject( view, i, blocks, ObjectType.block );
	i = transformObjectDataToObject( view, i, sprites, ObjectType.sprite );

	// Read layer data from buffer.
	let layers: Layer[] = [];
	let currentLayerIndex = 0;
	while ( currentLayerIndex < maxLayers ) {
		const data = transformLayerDataToLayer( view, i );
		i = data.i;
		layers.push( data.layer );
		++currentLayerIndex;
	}
	const backgroundLayers = createLayerList( layers[ 0 ], layers[ 1 ], layers[ 2 ], layers[ 3 ] );

	layers = [];
	currentLayerIndex = 0;
	while ( currentLayerIndex < maxLayers ) {
		const data = transformLayerDataToLayer( view, i );
		i = data.i;
		layers.push( data.layer );
		++currentLayerIndex;
	}
	const foregroundLayers = createLayerList( layers[ 0 ], layers[ 1 ], layers[ 2 ], layers[ 3 ] );

	return createMap( width, height, palette, blocks, sprites, backgroundLayers, foregroundLayers, backgroundColor );
};

const createLayerDataBytesAdder = ( dataList: ByteBlock[] ) => ( layer: Layer ): void => {
	const type = layer.getType();
	dataList.push( { type: DataType.Uint8, value: convertLayerTypeToByte( type ) } );

	switch ( type ) {
		case LayerType.image: {
			const data = layer.getImageData();
			dataList.push( { type: DataType.Uint8, value: data.getGraphics() } );
			dataList.push( { type: DataType.Float32, value: data.getScrollX() } );
			dataList.push( { type: DataType.Float32, value: data.getScrollY() } );
			dataList.push( { type: DataType.Float32, value: data.getOffsetX() } );
			dataList.push( { type: DataType.Float32, value: data.getOffsetY() } );
			const repeatBits = [
				data.getRepeatX() ? 1 : 0,
				data.getRepeatY() ? 1 : 0,
				0,
				0,
				0,
				0,
				0,
				0,
			];
			dataList.push( { type: DataType.Uint8, value: getByteFromBits( repeatBits ) } );
			dataList.push( { type: DataType.Uint8, value: Math.max( Math.min( data.getAlpha(), 1 ), 0 ) * 255 } );
			dataList.push( { type: DataType.Float32, value: data.getMoveX() } );
			dataList.push( { type: DataType.Float32, value: data.getMoveY() } );
			dataList.push( { type: DataType.Uint8, value: convertBlendModeToByte( data.getBlendMode() ) } );
		} break;
	}
};

const generateDataBytes = ( map: LvMap ): ArrayBuffer => {
	const {
		backgroundColor,
		backgroundLayers,
		blocks,
		foregroundLayers,
		height,
		palette,
		sprites,
		width,
	} = map.getProps();

	// Initialize data list with width, height, palette, & layers count.
	const dataList = generateDataList( width, height, palette, backgroundColor );

	// Generate bytes for block data.
	let typeFactory = getBlockTypeFactory( ObjectType.block );

	// For each object, add 2 bytes for type, then add bytes for each object data type
	// & add each datum to data list.
	blocks.forEach( object => {
		dataList.push( { type: DataType.Uint16, value: object.type() } );
		const data = typeFactory[ object.type() ].exportData;
		dataList.push( ...data.map( ( { type, key } ) => ( { type, value: object.getProp( key ) } ) ) );
	} );
	dataList.push( { type: DataType.Uint16, value: 0xFFFF } );
	typeFactory = getBlockTypeFactory( ObjectType.sprite );
	sprites.forEach( object => {
		dataList.push( { type: DataType.Uint16, value: object.type() } );
		const data = typeFactory[ object.type() ].exportData;
		dataList.push( ...data.map( ( { type, key } ) => ( { type, value: object.getProp( key ) } ) ) );
	} );
	dataList.push( { type: DataType.Uint16, value: 0xFFFF } );

	backgroundLayers.forEach( createLayerDataBytesAdder( dataList ) );
	foregroundLayers.forEach( createLayerDataBytesAdder( dataList ) );

	// Having calculated the total size, create a buffer, view, & iterate through data list
	// to set each datum in the buffer.
	const size = dataList.reduce( ( acc, { type } ) => acc + getDataTypeSize( type ), 0 );
	const buffer = new ArrayBuffer( size );
	const view = new DataView( buffer );
	let i = 0;
	dataList.forEach( ( { type, value } ) => {
		view[ `set${ type }` ]( i, value );
		i += getDataTypeSize( type );
	} );

	return buffer;
};

const splitMapBytes = ( data: ArrayBuffer, count: number ) => {
	const buffer = new ArrayBuffer( data.byteLength );
	const maps: ArrayBuffer[] = [];
	const view = new DataView( buffer );
	new Uint8Array( data ).forEach( ( byte, i ) => view.setUint8( i, byte ) );
	let i = 0;
	let start = i;
	let currentMap = 0;
	while ( currentMap < count ) {
		let state = `readingLayerOptions`;
		let type = 0;
		let objectType = ObjectType.block;
		i += getMapHeaderSize(); // Move to bytes after width, height, palette.

		// Read block & sprite data.
		for ( let j = 0; j < 2; ++j ) { // Runs twice: once for blocks, 2nd for sprites.
			state = `readingType`;
			while ( state !== `done` ) {
				if ( state === `readingType` ) {
					type = view.getUint16( i );

					// If type is terminator, move to next layer.
					if ( type === 0xFFFF ) {
						i += 2; // Move to bytes after type.
						state = `done`;
						objectType = ObjectType.sprite; // Move onto sprites next.
					} else { // Otherwise, interpret bytes as type for next object.
						state = `readingObjectData`;
						i += 2; // Move to bytes after type.
					}
				} else {
					// Go thru each object data type, read from buffer, then move forward bytes read.
					const typeFactory = getBlockTypeFactory( objectType );
					const data = typeFactory[ type ].exportData;
					data.forEach( ( { type } ) => {
						i += getDataTypeSize( type );
					} );

					// Since object has been fully read, try reading the next object’s type.
					state = `readingType`;
				}
			}
		}

		// Read layer data.
		let currentLayer = 0;
		while ( currentLayer < maxLayers * 2 ) {
			const currentLayerType = convertByteToLayerType( view.getUint8( i ) );

			switch ( currentLayerType ) {
				case LayerType.empty: {
					i += 1; // Move to bytes after layer options.
				} break;
				case LayerType.image: {
					i += 29; // Move to bytes after layer options.
				} break;
				case LayerType.rain: {
					i += 1; // Move to bytes after layer options.
				} break;
				default:
					throw new Error( `Unknown layer type: ${ currentLayerType }` );
			}
			++currentLayer;
		}

		const mapBuffer = new ArrayBuffer( i - start );
		const mapView = new DataView( mapBuffer );
		for ( let j = start; j < i; j++ ) {
			mapView.setUint8( j - start, view.getUint8( j ) );
		}
		maps.push( mapBuffer );
		++currentMap;
		start = i;
	}
	return {
		maps,
		remainingBytes: new Uint8Array( buffer ).slice( i ),
	};
};

const decodeLevelData = ( data: Uint8Array ): LevelData => {
	// Gather goal.
	const goalIdBuffer = new ArrayBuffer( 1 );
	const goalIdView = new DataView( goalIdBuffer );
	goalIdView.setUint8( 0, data[ 0 ] );
	const goalId = goalIdView.getUint8( 0 );
	const goalData = goals[ goalId ].exportData ?? [];
	const goalDataSize = goalData.reduce( ( acc, { type } ) => acc + getDataTypeSize( type ), 0 );
	const goalBuffer = new ArrayBuffer( goalDataSize );
	const goalView = new DataView( goalBuffer );
	for ( let i = 0; i < goalDataSize; i++ ) {
		goalView.setUint8( i, data[ i + 1 ] );
	}
	let i = 0;
	const goalOptions: { [key: string]: string } = {};
	goalData.forEach( ( { key, type } ) => {
		goalOptions[ key ] = goalView[ `get${ type }` ]( i ).toString();
		i += getDataTypeSize( type );
	} );
	const goal = createGoal( goalId, goalOptions );

	// Gather maps.
	const mapCount = data[ goalDataSize + 1 ];

	const mapStart = goalDataSize + 2 + mapCount * 4;
	const mapsBuffer = new ArrayBuffer( data.length - goalDataSize - 2 - mapCount * 4 );
	const mapsView = new DataView( mapsBuffer );
	for ( let i = 0; i < mapsBuffer.byteLength; i++ ) {
		mapsView.setUint8( i, data[ i + mapStart ] );
	}
	const mapData = splitMapBytes( mapsBuffer, mapCount );
	const maps = mapData.maps;

	return {
		goal,
		maps,
	};
};

const decodeLevelHeaders = ( data: Uint8Array ): LevelHeader => {
	// Gather name.
	const nameData = decodeText( data );
	const name = nameData.text;
	const remainingBytes = nameData.remainingBytes;

	// Gather ₧ score.
	const ptsBuffer = new ArrayBuffer( 4 );
	const ptsView = new DataView( ptsBuffer );
	ptsView.setUint8( 0, remainingBytes[ 0 ] );
	ptsView.setUint8( 1, remainingBytes[ 1 ] );
	ptsView.setUint8( 2, remainingBytes[ 2 ] );
	ptsView.setUint8( 3, remainingBytes[ 3 ] );
	const ptsScore = ptsView.getUint32( 0 );

	// Gather time score.
	const timeBuffer = new ArrayBuffer( 2 );
	const timeView = new DataView( timeBuffer );
	timeView.setUint8( 0, remainingBytes[ 4 ] );
	timeView.setUint8( 1, remainingBytes[ 5 ] );
	const totalSeconds = timeView.getUint16( 0 );
	const timeScoreMinutes = getMinutesFromTotalSeconds( totalSeconds );
	const timeScoreSeconds = getSecondsFromTotalSeconds( totalSeconds );

	return {
		name,
		ptsScore,
		timeScoreMinutes,
		timeScoreSeconds,
	};
};

const encodeLevelHeader = ( level: Level ): ByteBlock[] => {
	const data: ByteBlock[] = encodeText( level.getName() );
	data.push( { type: DataType.Uint32, value: level.getPtsScore() } );
	data.push( {
		type: DataType.Uint16,
		value: getTotalSecondsFromMinutesAndSeconds( level.getTimeScoreMinutes(), level.getTimeScoreSeconds() ),
	} );
	return data;
};

const encodeLevelData = ( level: Level ): ByteBlock[] => {
	const { goal, maps } = level.getProps();
	const data: ByteBlock[] = [ { type: DataType.Uint8, value: goal.getId() } ];
	const goalExportData = goals[ goal.getId() ].exportData ?? [];
	goalExportData.forEach( ( { key, type } ) => {
		data.push( { type, value: goal.getOptionData( key ) } );
	} );
	data.push( { type: DataType.Uint8, value: maps.length } );

	let mapPointerStart = getTotalBytes( data ) + ( maps.length * 4 );

	// Implement map pointers.
	maps.forEach( map => {
		data.push( { type: DataType.Uint32, value: mapPointerStart } );
		mapPointerStart += Array.from( new Uint8Array( map ) ).length;
	} );

	// Concat map data.
	maps.forEach( map => {
		new Uint8Array( map ).forEach( byte => data.push( { type: DataType.Uint8, value: byte } ) );
	} );
	return data;
};

const getMinutesFromTotalSeconds = ( totalSeconds: number ): number => {
	return Math.floor( totalSeconds / 60 );
};

const getSecondsFromTotalSeconds = ( totalSeconds: number ): number => {
	return totalSeconds % 60;
};

const getTotalSecondsFromMinutesAndSeconds = ( minutes: number, seconds: number ): number => {
	return ( minutes * 60 ) + seconds;
};

export {
	blendModeNames,
	createImageLayer,
	createBlockLayer,
	createEmptyLayer,
	createLayer,
	createLayerList,
	createLevel,
	createMap,
	createRainLayer,
	createSnowLayer,
	decodeLevelData,
	decodeLevelHeaders,
	encodeLevelData,
	encodeLevelHeader,
	generateDataBytes,
	layerTypeNames,
	transformMapDataToObject,
};
