// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { ReactElement, useState } from "react";

import { getOverworldTypeFactory } from '../../../common/objects';
import {
	MapObjectArgs,
	Overworld,
	OverworldEventFrame,
	OverworldLayerType,
	OverworldModeProps,
} from '../../../common/types';
import OverworldEventControls from './Overworld/OverworldEventControls';
import OverworldGridCanvas from './Overworld/OverworldGridCanvas';
import OverworldLayerControls from './Overworld/OverworldLayerControls';
import OverworldMapControls from './Overworld/OverworldMapControls';
import OverworldMapOptions from './Overworld/OverworldMapOptions';
import OverworldObjectControls from './Overworld/OverworldObjectControls';
import OverworldObjectOptions from './Overworld/OverworldObjectOptions';

function OverworldMode( props: OverworldModeProps ): ReactElement {
	const { exitMode, graphics, overworld, palettes, setOverworld } = props;
	const [ selectedEvent, setSelectedEvent ] = useState<number>( 0 );
	const [ selectedEventFrame, setSelectedEventFrame ] = useState<number>( 0 );
	const [ selectedMap, setSelectedMap ] = useState<number>( 0 );
	const [ selectedObject, setSelectedObject ] = useState<number | null>( null );
	const [ selectedObjectType, setSelectedObjectType ] = useState<number>( 0 );
	const [ overworldEditorMode, setOverworldEditorMode ] = useState<OverworldLayerType>( OverworldLayerType.block );

	const maps = overworld.getMapsList();
	const map = maps[ selectedMap ];
	const typesFactory = getOverworldTypeFactory( overworldEditorMode );

	const eventsList = overworld.getEventsList();
	const selectedEventEntry = selectedEvent > 0 ? eventsList.getEntry( selectedEvent - 1 ) : null;
	const selectedEventFrameEntry = selectedEventEntry
		? selectedEventEntry.getEntry( selectedEventFrame )
		: null;

	const addMap = (): void => setOverworld( overworld.addMap() );

	const generateMapSelector = ( index: number ) => (): void => {
		setSelectedMap( index );
		setOverworldEditorMode( OverworldLayerType.block );
		setSelectedObject( null );
		setSelectedObjectType( 0 );
	};

	const moveMapUp = (): void => {
		if ( selectedMap <= 0 ) {
			return;
		}
		setOverworld( overworld.moveMapUp( selectedMap ) );
		setSelectedMap( selectedMap - 1 );
	};

	const moveMapDown = (): void => {
		if ( selectedMap >= maps.length - 1 ) {
			return;
		}
		setOverworld( overworld.moveMapDown( selectedMap ) );
		setSelectedMap( selectedMap + 1 );
	};

	const removeMap = (): void => {
		setOverworld( overworld.removeMap( selectedMap ) );
		setSelectedMap( Math.max( 0, selectedMap - 1 ) );
		setOverworldEditorMode( OverworldLayerType.block );
		setSelectedObject( null );
		setSelectedObjectType( 0 );
	};

	const removeObject = (): void => {
		if ( selectedObject === null ) {
			return;
		}
		setOverworld( overworldEditorMode === OverworldLayerType.sprite
			? map.removeSprite( selectedObject )
			: map.removeBlock( selectedObject ) );
		setSelectedObject( null );
	};

	const updateObject = ( id: number, object: MapObjectArgs ): void => {
		setOverworld( overworldEditorMode === OverworldLayerType.sprite
			? map.updateSprite( id, object )
			: map.updateBlock( id, object ) );
	};

	const updateEventFrame = ( frame: OverworldEventFrame, i: number ): void => {
		setOverworld( ( overworld: Overworld ) => {
			const eventsList = overworld.getEventsList();
			const selectedEventEntry = selectedEvent > 0 ? eventsList.getEntry( selectedEvent - 1 ) : null;
			if ( ! selectedEventEntry ) {
				return overworld;
			}
			const updatedEvent = selectedEventEntry.updateFrame( i, frame );
			return eventsList.updateEvent( selectedEvent - 1, updatedEvent );
		} );
	};

	const updateSelectedEventFrame = ( frame: OverworldEventFrame ): void => {
		updateEventFrame( frame, selectedEventFrame );
	};

	const updateEditorMode = ( mode: OverworldLayerType ): void => {
		setOverworldEditorMode( mode );
		setSelectedObject( null );
		setSelectedEvent( 0 );
		setSelectedEventFrame( 0 );
	};

	return <div>
		<h1>O’erworld Mode</h1>
		<OverworldMapControls
			addMap={ addMap }
			generateMapSelector={ generateMapSelector }
			maps={ maps }
			moveMapDown={ moveMapDown }
			moveMapUp={ moveMapUp }
			removeMap={ removeMap }
			selectedMap={ selectedMap }
		/>
		<OverworldMapOptions
			map={ map }
			setOverworld={ setOverworld }
		/>
		<OverworldGridCanvas
			graphics={ graphics }
			layerMode={ overworldEditorMode }
			map={ map }
			palettes={ palettes }
			selectedEventFrames={ selectedEventEntry === null ? [] : selectedEventEntry.getFrames() }
			selectedFrame={ selectedEventFrame }
			selectedObject={ selectedObject }
			selectedObjectType={ selectedObjectType }
			setOverworld={ setOverworld }
			setSelectedObject={ setSelectedObject }
			updateSelectedEventFrame={ updateSelectedEventFrame }
		/>
		<OverworldLayerControls
			overworldEditorMode={ overworldEditorMode }
			setOverworldEditorMode={ updateEditorMode }
		/>
		<OverworldObjectControls
			typesFactory={ typesFactory }
			selectedObjectType={ selectedObjectType }
			setSelectedObjectType={ setSelectedObjectType }
		/>
		{ selectedObject !== null && <OverworldObjectOptions
			layerMode={ overworldEditorMode }
			removeObject={ removeObject }
			selectedEventEntry={ selectedEventEntry }
			selectedEventFrameEntry={ selectedEventFrameEntry }
			selectedFrame={ selectedEventFrame }
			selectedMap={ map }
			selectedObjectIndex={ selectedObject }
			setSelectedObject={ setSelectedObject }
			typesFactory={ typesFactory }
			updateEventFrame={ updateEventFrame }
			updateSelectedEventFrame={ updateSelectedEventFrame }
			updateObject={ updateObject }
		/> }
		<OverworldEventControls
			eventsList={ overworld.getEventsList() }
			layerMode={ overworldEditorMode }
			selectedEvent={ selectedEvent }
			selectedEventFrame={ selectedEventFrame }
			setOverworld={ setOverworld }
			setSelectedEvent={ setSelectedEvent }
			setSelectedEventFrame={ setSelectedEventFrame }
			setSelectedObject={ setSelectedObject }
			updateEventFrame={ updateEventFrame }
			updateSelectedEventFrame={ updateSelectedEventFrame }
		/>
		<div><button onClick={ exitMode }>← Back</button></div>
	</div>;
}

export default OverworldMode;
