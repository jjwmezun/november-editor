import { ReactElement, SyntheticEvent, useEffect, useState } from 'react';
import { useImmer } from 'use-immer';
import {
	createMap,
	generateDataBytes,
	transformMapDataToObject,
} from '../../../common/levels';
import {
	LevelEditorProps,
	LvMap,
} from '../../../common/types';

import MapEditor from './LevelEditor/MapEditor';
import { LevelOptions } from './LevelEditor/LevelOptions';
import { MapSelectorList } from './LevelEditor/MapSelectorList';

const LevelEditor = ( props: LevelEditorProps ): ReactElement => {
	const {
		closeLevel,
		graphics,
		level,
		name,
		paletteNames,
		palettes,
		setLevel,
		updateLevelName,
	} = props;

	const [ selectedMap, setSelectedMap ] = useImmer<LvMap>( transformMapDataToObject( level.getMaps()[ 0 ] ) );
	const [ selectedMapIndex, setSelectedMapIndex ] = useState<number>( 0 );

	const maps = level.getMaps();

	const setMaps = ( newMaps: ArrayBuffer[] ) => setLevel( level.updateMaps( newMaps ) );

	const addMap = () => {
		setSelectedMapIndex( maps.length );
		const map = createMap();
		setSelectedMap( map );
		setMaps( [ ...maps, generateDataBytes( map ) ] );
	};

	const deleteMap = () => {
		if ( maps.length < 2 ) {
			return;
		}
		setMaps( maps.filter( ( _, i ) => i !== selectedMapIndex ) );
		const newSelectedMapIndex = selectedMapIndex > 0 ? selectedMapIndex - 1 : 0;
		setSelectedMapIndex( newSelectedMapIndex );
		setSelectedMap( transformMapDataToObject( maps[ newSelectedMapIndex ] ) );
	};

	const exit = () => {
		closeLevel();
		setSelectedMapIndex( 0 );
		setSelectedMap( transformMapDataToObject( level.getMaps()[ 0 ] ) );
	};

	const exportMap = () => {
		if ( selectedMapIndex === null ) {
			return;
		}
		window.electronAPI.exportMap( maps[ selectedMapIndex ] );
	};

	const generateMapSelector = ( i: number ) => () => {
		const mapobj = transformMapDataToObject( maps[ i ] );
		setSelectedMapIndex( i );
		setSelectedMap( mapobj );
	};

	const importMap = () => {
		window.electronAPI.importMap();
	};

	const importMapData = ( _event: SyntheticEvent, data: Buffer<ArrayBuffer> ) => {
		const map = transformMapDataToObject( data.buffer );
		setSelectedMap( map );
		setSelectedMapIndex( maps.length );
		setMaps( [ ...maps, data.buffer ] );
	};

	const moveMapDown = () => {
		if ( selectedMapIndex === null || selectedMapIndex === maps.length - 1 ) {
			return;
		}
		setMaps( ( () => {
			const newMaps = [ ...maps ];
			const temp = newMaps[ selectedMapIndex ];
			newMaps[ selectedMapIndex ] = newMaps[ selectedMapIndex + 1 ];
			newMaps[ selectedMapIndex + 1 ] = temp;
			return newMaps;
		} )() );
		setSelectedMapIndex( selectedMapIndex + 1 );
	};

	const moveMapUp = () => {
		if ( selectedMapIndex === null || selectedMapIndex === 0 ) {
			return;
		}
		setMaps( ( () => {
			const newMaps = [ ...maps ];
			const temp = newMaps[ selectedMapIndex ];
			newMaps[ selectedMapIndex ] = newMaps[ selectedMapIndex - 1 ];
			newMaps[ selectedMapIndex - 1 ] = temp;
			return newMaps;
		} )() );
		setSelectedMapIndex( selectedMapIndex - 1 );
	};

	const onClose = () => {
		setSelectedMapIndex( 0 );
		setSelectedMap( transformMapDataToObject( level.getMaps()[ 0 ] ) );
	};

	const onNew = () => {
		setSelectedMapIndex( 0 );
		setSelectedMap( transformMapDataToObject( level.getMaps()[ 0 ] ) );
	};

	const onOpen = () => {
		setSelectedMapIndex( 0 );
		setSelectedMap( transformMapDataToObject( level.getMaps()[ 0 ] ) );
	};

	useEffect( () => {
		window.electronAPI.on( `import-map__level-editor`, importMapData );
		window.electronAPI.on( `open__level-editor`, onOpen );
		window.electronAPI.on( `close__level-editor`, onClose );
		window.electronAPI.on( `new__level-editor`, onNew );

		return () => {
			window.electronAPI.remove( `import-map__level-editor` );
			window.electronAPI.remove( `open__level-editor` );
			window.electronAPI.remove( `close__level-editor` );
			window.electronAPI.remove( `new__level-editor` );
		};
	}, [ maps ] );

	return <div>
		<h1>Level editor</h1>
		<LevelOptions
			level={ level }
			name={ name }
			setLevel={ setLevel }
			updateLevelName={ updateLevelName }
		/>
		<MapSelectorList
			generateMapSelector={ generateMapSelector }
			maps={ maps }
			selectedMapIndex={ selectedMapIndex }
		/>
		<div>
			<h2>Map controls</h2>
			<div>
				<button disabled={ maps.length >= 255 } onClick={ addMap }>Add Map</button>
				<button disabled={ maps.length < 2 } onClick={ deleteMap }>Delete Map</button>
				<button
					disabled={ selectedMapIndex === null || selectedMapIndex === 0 }
					onClick={ moveMapUp }
				>
					↑
				</button>
				<button
					disabled={ selectedMapIndex === null || selectedMapIndex === maps.length - 1 }
					onClick={ moveMapDown }
				>
					↓
				</button>
				<button onClick={ exportMap }>Export Map</button>
				<button disabled={ maps.length >= 255 } onClick={ importMap }>Import Map</button>
			</div>
		</div>
		<MapEditor
			graphics={ graphics }
			maps={ maps }
			paletteNames={ paletteNames }
			palettes={ palettes }
			selectedMap={ selectedMap }
			selectedMapIndex={ selectedMapIndex }
			setMaps={ setMaps }
			setSelectedMap={ setSelectedMap }
		/>
		<div>
			<button onClick={ exit }>Back to Level List</button>
		</div>
	</div>;
};

export default LevelEditor;
