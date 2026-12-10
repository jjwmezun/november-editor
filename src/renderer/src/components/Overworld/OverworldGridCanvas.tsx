// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { MouseEvent, ReactElement, useEffect, useRef, useState } from "react";

import {
	Coordinates,
	MapObject,
	OverworldEventFrame,
	OverworldEventUpdateAdd,
	OverworldEventUpdateChange,
	OverworldEventUpdateRemove,
	OverworldGridCanvasProps,
	OverworldLayerType,
	OverworldMap,
	OverworldRenderer,
} from '../../../../common/types';
import { getMousePosition } from '../../../../common/utils';
import generateRenderer from '../../../../common/render-ow';
import { getOverworldTypeGenerator } from '../../../../common/objects';

function getLayerObjects(
	layerMode: OverworldLayerType,
	map: OverworldMap,
	selectedEventFrames: readonly OverworldEventFrame[],
	selectedFrame: number,
): readonly MapObject[] {
	const objects = layerMode === OverworldLayerType.sprite
		? [ ...map.getSprites() ]
		: [ ...map.getBlocks() ];

	// Update objects shown & editable based on frames going up to current frame.
	if ( layerMode === OverworldLayerType.block && selectedEventFrames.length !== 0 ) {
		for ( let i = 0; i <= selectedFrame; i++ ) {
			const updates = selectedEventFrames[ i ] ? selectedEventFrames[ i ].getUpdates() : [];
			updates.forEach( update => {
				if ( update.getMap() !== map.getId() ) {
					return;
				}

				switch ( update.getType() ) {
					case `add`: {
						const updateValue = update.getUpdate() as OverworldEventUpdateAdd;
						objects.push( updateValue.getObject() );
					}
					break;
					case `change`: {
						const updateValue = update.getUpdate() as OverworldEventUpdateChange;
						objects.forEach( ( o, i ) => {
							if ( o.id() === updateValue.getObjectId() ) {
								objects[ i ] = objects[ i ].update( updateValue.getChanges() );
							}
						} );
					}
					break;
					case `remove`: {
						// eslint-disable-next-line max-len
						const updateValue: OverworldEventUpdateRemove = update.getUpdate() as OverworldEventUpdateRemove;
						objects.forEach( ( o, i ) => {
							if ( o.id() === updateValue.getObjectId() ) {
								objects[ i ] = objects[ i ].update( { hidden: true } );
							}
						} );
					}
					break;
				}
			} );
		}
	}

	return objects;
}

function OverworldGridCanvas( props: OverworldGridCanvasProps ): ReactElement {
	const canvasRef = useRef<HTMLCanvasElement>( null );
	const [ hover, setHover ] = useState<Coordinates>( { x: -1, y: -1 } );
	const [ renderer, setRenderer ] = useState<OverworldRenderer | null>( null );
	const [ showGrid, setShowGrid ] = useState<boolean>( true );
	const [ zoom, setZoom ] = useState<number>( 1 );

	const {
		graphics,
		layerMode,
		map,
		palettes,
		selectedEventFrames,
		selectedFrame,
		selectedObject,
		selectedObjectType,
		setOverworld,
		setSelectedObject,
		updateSelectedEventFrame,
	} = props;

	const width = map.getWidthBlocks();
	const height = map.getHeightBlocks();
	const typeGenerator = getOverworldTypeGenerator( layerMode );
	const objects = getLayerObjects( layerMode, map, selectedEventFrames, selectedFrame );

	// Select object on left click.
	const onClick = ( e: MouseEvent ) => {
		const { x, y } = getMousePosition( e );

		const gridX = Math.floor( x / ( 16 * zoom ) );
		const gridY = Math.floor( y / ( 16 * zoom ) );

		let newSelectedObject: number | null = null;

		// Go backwards so that the topmost object is selected first.
		for ( let i = objects.length - 1; i >= 0; i-- ) {
			const object = objects[ i ];

			// Ignore hidden objects.
			if ( object.hidden() ) {
				continue;
			}

			if (
				gridX >= object.xBlocks()
				&& gridX < object.rightBlocks()
				&& gridY >= object.yBlocks()
				&& gridY < object.bottomBlocks()
			) {
				newSelectedObject = layerMode === OverworldLayerType.sprite ? i : objects[ i ].id();
				console.log( newSelectedObject );
				break;
			}
		}
		if ( ! renderer ) {
			return;
		}
		setSelectedObject( newSelectedObject );
	};

	// Update cursor visuals on mouse move.
	const onMouseMove = ( e: MouseEvent ) => {
		const { x, y } = getMousePosition( e );

		const gridX = Math.floor( x / ( 16 * zoom ) );
		const gridY = Math.floor( y / ( 16 * zoom ) );

		if ( hover.x === gridX && hover.y === gridY ) {
			return;
		}

		setHover( { x: gridX, y: gridY } );
		if ( ! renderer ) {
			return;
		}
		renderer.updateHoverTile( gridX, gridY );
	};

	// Create object on right click.
	const onRightClick = ( e: MouseEvent ) => {
		e.preventDefault();

		const { x, y } = getMousePosition( e );

		const gridX = Math.floor( x / ( 16 * zoom ) );
		const gridY = Math.floor( y / ( 16 * zoom ) );

		const newId = layerMode === OverworldLayerType.sprite ? 0 : map.getLatestId();
		const object = typeGenerator( newId, selectedObjectType, gridX, gridY );

		// If not in an event frame, add the object globally.
		// Otherwise, add an event addition instead.
		if ( layerMode === OverworldLayerType.sprite ) {
			setOverworld( map.addSprite( object ) );
		} else if ( selectedEventFrames.length === 0 ) {
			setOverworld( map.addBlock( object ) );
		} else {
			const updatedFrame = selectedEventFrames[ selectedFrame ].addEventAdd(
				map.getId(),
				object,
			);
			updateSelectedEventFrame( updatedFrame );
		}
		setSelectedObject( null );
	};

	const updateZoom = ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = Number( e.target.value );
		setZoom( value );
	};

	useEffect( () => {
		if ( canvasRef.current ) {
			const newRenderer = generateRenderer( canvasRef.current, map, graphics, palettes, 2, layerMode, zoom );
			setRenderer( newRenderer );
		}
	}, [ canvasRef ] );

	useEffect( () => {
		if ( ! renderer ) {
			return;
		}

		// If ID is set, search for object & set rects based on that object.
		let object : MapObject | null = null;
		if ( selectedObject !== null ) {
			if ( layerMode === OverworldLayerType.sprite ) {
				object = map.getSprites()[ selectedObject ];
			} else {
				for ( let i = 0; i < objects.length; ++i ) {
					if ( objects[ i ].id() === selectedObject ) {
						object = objects[ i ];
						break;
					}
				}
			}
		}

		renderer.updateSelectedObject( object, layerMode );
	}, [ objects, selectedObject, renderer ] );

	useEffect( () => {
		if ( ! renderer ) {
			return;
		}
		renderer.updateShowGrid( showGrid );
	}, [ showGrid, renderer ] );

	useEffect( () => {
		if ( ! renderer ) {
			return;
		}
		renderer.updateResolution( width, height, zoom );
	}, [ height, width, zoom ] );

	useEffect( () => {
		if ( ! renderer ) {
			return;
		}
		renderer.updateSelectedLayer( layerMode );
	}, [ layerMode, renderer ] );

	useEffect( () => {
		if ( ! renderer ) {
			return;
		}
		if ( layerMode === OverworldLayerType.sprite ) {
			renderer.updateSprites( objects );
		} else {
			renderer.updateBlocks( objects );
		}
	}, [ layerMode, objects, renderer ] );

	useEffect( () => {
		if ( ! renderer ) {
			return;
		}

		// Set up animation loop on 1st load.
		let prevTicks: number | null = null;
		let frame: number = 0;
		const tick = ( ticks: number ) => {
			if ( prevTicks === null ) {
				prevTicks = ticks;
			} else {
				const delta = ticks - prevTicks;
				if ( delta > 1000 / 60 ) {
					renderer.updateAnimationFrame( ++frame );
					renderer.render();
					prevTicks = ticks;
				}
			}
			window.requestAnimationFrame( tick );
		};
		const handle = window.requestAnimationFrame( tick );

		return () => window.cancelAnimationFrame( handle );
	}, [ renderer ] );

	return <div>
		<h2>O’erworld Canvas</h2>
		<div>
			<label>
				<span>Zoom:</span>
				<input
					max={ 8 }
					min={ 1 }
					step={ 0.25 }
					type="range"
					value={ zoom }
					onChange={ updateZoom }
				/>
				<span>{ zoom }</span>
			</label>
		</div>
		<div>
			<label>
				<input
					type="checkbox"
					checked={ showGrid }
					onChange={ () => setShowGrid( !showGrid ) }
				/>
				Show grid
			</label>
		</div>
		<div className="overworld__canvas">
			<canvas
				ref={ canvasRef }
				height={ height * 16 * zoom }
				width={ width * 16 * zoom }
				onClick={ onClick }
				onContextMenu={ onRightClick }
				onMouseMove={ onMouseMove }
			/>
		</div>
	</div>;
}

export default OverworldGridCanvas;
