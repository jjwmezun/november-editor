import { createObject, getBlockTypeFactory } from './objects';
import { getDataTypeSize, getTotalBytes } from './bytes';
import { createGoal, goals } from './goals';
import { encodeText, decodeText } from './text';
import {
	BackgroundLayerData,
	BlockLayerData,
	ByteBlock,
	DataType,
	Goal,
	Layer,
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

const convertBlockLayerDataToJSON = ( layer: Layer ): object => {
	if ( ! ( `objects` in layer.data ) ) {
		throw new Error( `Invalid block layer data` );
	}
	return {
		objects: layer.data.objects.map( object => object.toJSON() ),
		scrollX: layer.data.scrollX,
	};
};

const convertLayerToJSON = ( layer: Layer ): object => {
	return {
		type: layer.type,
		data: layer.type === LayerType.block || layer.type === LayerType.sprite
			? convertBlockLayerDataToJSON( layer )
			: layer.data,
	};
};

const generateDataList = (
	width: number = 0,
	height: number = 0,
	layerCount: number = 0,
	palette: number = 0,
): ByteBlock[] => {
	return [
		{ type: DataType.Uint16, value: width },
		{ type: DataType.Uint16, value: height },
		{ type: DataType.Uint8, value: palette },
		{ type: DataType.Uint8, value: layerCount },
	];
};

const getDataFromMapHeader = ( view: DataView ): LvMapByteProps => {
	const width = view.getUint16( 0 );
	const height = view.getUint16( 2 );
	const palette = view.getUint8( 4 );
	const layerCount = view.getUint8( 5 );
	return {
		width,
		height,
		palette,
		layerCount,
	};
};

const getMapHeaderSize = () => generateDataList().reduce( ( acc, { type } ) => acc + getDataTypeSize( type ), 0 );

const layerTypeNames = Object.freeze( {
	[ LayerType.background ]: `Background`,
	[ LayerType.block ]: `Block`,
	[ LayerType.sprite ]: `Sprite`,
	[ LayerType.rain ]: `Rain`,
} );

const convertLayerTypeToByte = ( type: LayerType ): number => {
	switch ( type ) {
		case LayerType.block:
			return 0;
		case LayerType.sprite:
			return 1;
		case LayerType.background:
			return 2;
		case LayerType.rain:
			return 3;
		default:
			throw new Error( `Invalid layer type: ${ type }` );
	}
};

const convertByteToLayerType = ( byte: number ): LayerType => {
	switch ( byte ) {
		case 0:
			return LayerType.block;
		case 1:
			return LayerType.sprite;
		case 2:
			return LayerType.background;
		case 3:
			return LayerType.rain;
		default:
			throw new Error( `Invalid layer type byte: ${ byte }` );
	}
};

const createBackgroundLayer = (
	graphics: number = 0,
	scrollX: number = 1.0,
	scrollY: number = 1.0,
): Layer => {
	return createLayer(
		LayerType.background,
		{
			graphics,
			scrollX,
			scrollY,
		},
	);
};

const createBlankLayerOfType = ( type: LayerType ): Layer => {
	switch ( type ) {
		case LayerType.block:
		case LayerType.sprite:
			return createLayer(
				type,
				{
					objects: [],
					scrollX: 1.0,
				},
			);
		case LayerType.background:
			return createLayer(
				type,
				{
					graphics: 0,
					scrollX: 1.0,
					scrollY: 1.0,
				},
			);
		case LayerType.rain:
			return createRainLayer();
		default:
			throw new Error( `Invalid layer type: ${ type }` );
	}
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

const createLayer = (
	type: LayerType = LayerType.block,
	data: BlockLayerData | BackgroundLayerData,
): Layer => Object.freeze( {
	type,
	data,
} );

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
	layers: Layer[] = [],
	palette: number = 0,
	blocks: MapObject[] = [],
	sprites: MapObject[] = [],
): LvMap => {
	return Object.freeze( {
		addBlock: ( o: MapObjectArgs ) => createMap(
			width,
			height,
			layers,
			palette,
			[ ...blocks, createObject( o ) ],
			sprites,
		),
		addLayer: ( type: LayerType ): LvMap => createMap(
			width,
			height,
			[ ...layers, createBlankLayerOfType( type ) ],
			palette,
		),
		addSprite: ( o: MapObjectArgs ) => createMap(
			width,
			height,
			layers,
			palette,
			blocks,
			[ ...sprites, createObject( o ) ],
		),
		getBlocks: () => blocks,
		getHeightBlocks: () => height,
		getHeightPixels: () => height * 16,
		getLayers: () => layers,
		getProps: (): LvMapProps => ( {
			blocks,
			height,
			layers,
			palette,
			sprites,
			width,
		} ),
		getSprites: () => sprites,
		getWidthBlocks: () => width,
		getWidthPixels: () => width * 16,
		removeLayer: ( index: number ) => {
			const newLayers = [ ...layers ];
			newLayers.splice( index, 1 );
			return createMap( width, height, newLayers, palette, blocks, sprites );
		},
		switchLayers: ( a: number, b: number ): LvMap => {
			const newLayers = [ ...layers ];
			const temp = newLayers[ a ];
			newLayers[ a ] = newLayers[ b ];
			newLayers[ b ] = temp;
			return createMap( width, height, newLayers, palette, blocks, sprites );
		},
		toJSON: () => ( {
			blocks,
			height,
			layers: layers.map( convertLayerToJSON ),
			palette,
			sprites,
			width,
		} ),
		updateBlock: ( index: number, o: MapObjectArgs ) => {
			const newBlocks = [ ...blocks ];
			newBlocks[ index ] = newBlocks[ index ].update( o );
			return createMap( width, height, layers, palette, newBlocks, sprites );
		},
		updateLayer: ( index: number ) => {
			return {
				addObject: ( object: MapObjectArgs ) => {
					const newLayers = [ ...layers ];
					if ( `objects` in newLayers[ index ].data ) {
						newLayers[ index ].data.objects.push( createObject( object ) );
					}
					return createMap( width, height, newLayers, palette, blocks, sprites );
				},
				removeObject: ( objectIndex: number ) => {
					const newLayers = [ ...layers ];
					if ( `objects` in newLayers[ index ].data ) {
						newLayers[ index ].data.objects.splice( objectIndex, 1 );
					}
					return createMap( width, height, newLayers, palette, blocks, sprites );
				},
				updateBackgroundGraphics: ( newBackgroundTextureIndex: number ) => {
					const newLayers = [ ...layers ];
					if ( `graphics` in newLayers[ index ].data ) {
						newLayers[ index ].data.graphics = newBackgroundTextureIndex;
					}
					return createMap( width, height, newLayers, palette, blocks, sprites );
				},
				updateObject: ( objectIndex: number, newObject: MapObjectArgs ) => {
					const newLayers = [ ...layers ];
					if ( `objects` in newLayers[ index ].data ) {
						newLayers[ index ].data.objects[ objectIndex ] =
							newLayers[ index ].data.objects[ objectIndex ].update( newObject );
					}
					return createMap( width, height, newLayers, palette, blocks, sprites );
				},
				updateOption: ( key: string, value: unknown ) => {
					const newLayers = [ ...layers ];
					newLayers[ index ].data[ key ] = value;
					return createMap( width, height, newLayers, palette, blocks, sprites );
				},
			};
		},
		updateHeight: ( newHeight: number ) => {
			return createMap( width, newHeight, layers, palette, blocks, sprites );
		},
		updatePalette: ( newPalette: number ) => {
			return createMap( width, height, layers, newPalette, blocks, sprites );
		},
		updateSprite: ( index: number, o: MapObjectArgs ) => {
			const newSprites = [ ...sprites ];
			newSprites[ index ] = newSprites[ index ].update( o );
			return createMap( width, height, layers, palette, blocks, newSprites );
		},
		updateWidth: ( newWidth: number ) => {
			return createMap( newWidth, height, layers, palette, blocks, sprites );
		},
	} );
};

const createRainLayer = (): Layer => {
	return {
		type: LayerType.rain,
		data: {},
	};
};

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

const transformMapDataToObject = ( data: ArrayBuffer ): LvMap => {
	const view = new DataView( data );

	// Read width and height from buffer.
	const { height, layerCount, palette, width } = getDataFromMapHeader( view );

	const blocks: MapObject[] = [];
	const sprites: MapObject[] = [];

	// Read block data.
	let i = getMapHeaderSize(); // Initialize to bytes after width, height, palette, & layer count.
	i = transformObjectDataToObject( view, i, blocks, ObjectType.block );
	transformObjectDataToObject( view, i, sprites, ObjectType.sprite );

	/*
	// Read layer data from buffer.
	const layers: Layer[] = [];
	let currentLayerIndex = 0;
	let currentLayer: Layer = createBlockLayer( LayerType.block, [], 0 );
	let state = `readingLayerOptions`;
	let objectType = 0;
	let i = getMapHeaderSize(); // Initialize to bytes after width, height, palette, & layer count.
	let layerType = LayerType.block;
	while ( currentLayerIndex < layerCount ) {
		if ( state === `readingLayerOptions` ) {
			layerType = convertByteToLayerType( view.getUint8( i ) );
			i += 1;

			switch ( layerType ) {
				case LayerType.background: {
					const graphics = view.getUint8( i );
					i += 1;
					const scrollX = view.getFloat32( i );
					i += 4;
					const scrollY = view.getFloat32( i );
					i += 4;
					currentLayer = createBackgroundLayer(
						graphics,
						scrollX,
						scrollY,
					);
				} break;
				case LayerType.block:
				case LayerType.sprite: {
					const scrollX = view.getFloat32( i );
					i += 4;
					currentLayer = createBlockLayer(
						layerType,
						[],
						scrollX,
					);
				} break;
				case LayerType.rain: {
					currentLayer = createRainLayer();
				} break;
			}
			state = `readingType`;
		} else if ( state === `readingType` ) {
			objectType = view.getUint16( i );

			// If objectType is terminator, move to next layer.
			if ( objectType === 0xFFFF ) {
				layers.push( currentLayer );
				++currentLayerIndex;
				i += 2; // Move to bytes after objectType.
				state = `readingLayerOptions`;
			} else { // Otherwise, interpret bytes as objectType for next object.
				state = `readingObjectData`;
				i += 2; // Move to bytes after objectType.
			}
		} else {
			// Initialize object with type’s default.
			const typeFactory = getBlockTypeFactory( layerType );
			const object = typeFactory[ objectType ].create( 0, 0, 0 );

			// Go thru each object data type, read from buffer, then move forward bytes read.
			const data = typeFactory[ objectType ].exportData;
			data.forEach( ( { type, key } ) => {
				object[ key ] = view[ `get${ type }` ]( i );
				i += getDataTypeSize( type );
			} );
			if ( ! ( `objects` in currentLayer.data ) ) {
				throw new Error( `Layer of type ${ layerType } must have objects.` );
			}
			currentLayer.data.objects.push( createObject( { ...object, type: objectType } ) );

			// Since object has been fully read, try reading the next object’s type.
			state = `readingType`;
		}
	}
	*/

	return createMap( width, height, [], palette, blocks, sprites );
};

const generateDataBytes = ( map: LvMap ): ArrayBuffer => {
	const { blocks, height, layers, palette, sprites, width } = map.getProps();

	// Initialize data list with width, height, palette, & layers count.
	const dataList = generateDataList( width, height, layers.length, palette );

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

	/*
	layers.forEach( layer => {
		// Add layer options.
		dataList.push( { type: DataType.Uint8, value: convertLayerTypeToByte( layer.type ) } );

		switch ( layer.type ) {
			case LayerType.background: {
				if ( ! ( `graphics` in layer.data ) ) {
					throw new Error( `Layer of type ${ layer.type } must have graphics.` );
				}
				dataList.push( { type: DataType.Uint8, value: layer.data.graphics } );
				dataList.push( { type: DataType.Float32, value: layer.data.scrollX } );
				dataList.push( { type: DataType.Float32, value: layer.data.scrollY } );
			} break;
			case LayerType.block:
			case LayerType.sprite: {
				if ( ! ( `scrollX` in layer.data ) ) {
					throw new Error( `Layer of type ${ layer.type } must have scrollX.` );
				}
				dataList.push( { type: DataType.Float32, value: layer.data.scrollX } );
				if ( ! ( `objects` in layer.data ) ) {
					throw new Error( `Layer of type ${ layer.type } must have objects.` );
				}
				const typeFactory = getBlockTypeFactory( layer.type );

				// For each object, add 2 bytes for type, then add bytes for each object data type
				// & add each datum to data list.
				layer.data.objects.forEach( object => {
					dataList.push( { type: DataType.Uint16, value: object.type() } );
					const data = typeFactory[ object.type() ].exportData;
					dataList.push( ...data.map( ( { type, key } ) => ( { type, value: object.getProp( key ) } ) ) );
				} );
			} break;
		}

		// Add terminator for layer.
		dataList.push( { type: DataType.Uint16, value: 0xFFFF } );
	} );
	*/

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
		const layerCount = view.getUint8( i + 5 );
		let currentLayer = 0;
		let currentLayerType = LayerType.block;
		let state = `readingLayerOptions`;
		let type = 0;
		let objectType = ObjectType.block;
		i += getMapHeaderSize(); // Move to bytes after width, height, palette, & layer count.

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

		/*
		state = `readingLayerOptions`;
		while ( currentLayer < layerCount ) {
			if ( state === `readingLayerOptions` ) {
				currentLayerType = convertByteToLayerType( view.getUint8( i ) );

				switch ( currentLayerType ) {
					case LayerType.background: {
						i += 10; // Move to bytes after layer options.
					} break;
					case LayerType.block:
					case LayerType.sprite: {
						i += 5; // Move to bytes after layer options.
					} break;
					case LayerType.rain: {
						i += 1; // Move to bytes after layer options.
					} break;
					default:
						throw new Error( `Unknown layer type: ${ currentLayerType }` );
				}
				state = `readingType`;
			} else if ( state === `readingType` ) {
				type = view.getUint16( i );

				// If type is terminator, move to next layer.
				if ( type === 0xFFFF ) {
					++currentLayer;
					i += 2; // Move to bytes after type.
					state = `readingLayerOptions`;
				} else { // Otherwise, interpret bytes as type for next object.
					state = `readingObjectData`;
					i += 2; // Move to bytes after type.
				}
			} else {
				// Go thru each object data type, read from buffer, then move forward bytes read.
				const typeFactory = getBlockTypeFactory( currentLayerType );
				const data = typeFactory[ type ].exportData;
				data.forEach( ( { type } ) => {
					i += getDataTypeSize( type );
				} );

				// Since object has been fully read, try reading the next object’s type.
				state = `readingType`;
			}
		}
		*/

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
	createBackgroundLayer,
	createBlockLayer,
	createLayer,
	createLevel,
	createMap,
	createRainLayer,
	decodeLevelData,
	decodeLevelHeaders,
	encodeLevelData,
	encodeLevelHeader,
	generateDataBytes,
	layerTypeNames,
	transformMapDataToObject,
};
