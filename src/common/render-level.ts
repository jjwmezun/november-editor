import { getBlockTypeFactory } from './objects';
import {
	BackgroundColor,
	Graphics,
	Layer,
	LvMap,
	MapEditorMode,
	MapObject,
	LayerRenderer,
	MapRenderer,
	ObjectType,
	PaletteList,
	Rect,
	ShaderType,
	LayerList,
} from './types';
import { createMat3 } from './mat';
import {
	createRenderRectObject,
	createShaderProgram,
} from './render';
import createLayerRenderer from './render-layer';
import { createObjectRenderer } from './render-objects';
import createBackgroundColorRenderer from './render-background-color';

const createMapRenderer = (
	ctx: WebGL2RenderingContext,
	palettes: PaletteList,
	graphics: Graphics,
	blocks: MapObject[],
	sprites: MapObject[],
	backgroundLayers: LayerList,
	foregroundLayers: LayerList,
	selectedPalette: number,
	mapWidth: number,
	mapHeight: number,
	magnification: number,
	backgroundColor: BackgroundColor,
): MapRenderer => {
	ctx.enable( ctx.BLEND );
	ctx.blendFunc( ctx.SRC_ALPHA, ctx.ONE_MINUS_SRC_ALPHA );
	ctx.viewport( 0, 0, mapWidth * 16 * magnification, mapHeight * 16 * magnification );

	let backgroundColorRenderer = createBackgroundColorRenderer(
		ctx,
		backgroundColor,
	);

	let blockRenderer = createObjectRenderer(
		ctx,
		palettes,
		graphics,
		ObjectType.block,
		selectedPalette,
		mapWidth,
		mapHeight,
		blocks,
	);

	let spriteRenderer = createObjectRenderer(
		ctx,
		palettes,
		graphics,
		ObjectType.sprite,
		selectedPalette,
		mapWidth,
		mapHeight,
		sprites,
	);

	let backgroundLayerRenderers = backgroundLayers
		.map( ( layer: Layer ) => createLayerRenderer(
			ctx,
			palettes,
			graphics,
			selectedPalette,
			mapWidth,
			mapHeight,
			layer,
		) );

	let foregroundLayerRenderers = foregroundLayers
		.map( ( layer: Layer ) => createLayerRenderer(
			ctx,
			palettes,
			graphics,
			selectedPalette,
			mapWidth,
			mapHeight,
			layer,
		) );

	const gridLines = ( () => {
		const program = createShaderProgram(
			ctx,
			[
				{
					type: ShaderType.VERTEX_SHADER,
					source: `#version 300 es

						in vec2 a_position;

						out vec2 v_position;

						uniform vec2 u_resolution;

						void main() {
							gl_Position = vec4( a_position, 0.0, 1.0 );
							v_position = ( a_position + vec2( 1.0, 1.0 ) )
								/ vec2( 2.0, 2.0 )
								* vec2( u_resolution.x, u_resolution.y );
						}
					`,
				},
				{
					type: ShaderType.FRAGMENT_SHADER,
					source: `#version 300 es

						precision mediump float;

						in vec2 v_position;

						out vec4 frag_color;

						uniform float u_opacity;

						void main() {
							float x = mod( v_position.x, 16.0 );
							float y = mod( v_position.y, 16.0 );
							if ( x > 1.0 && y > 1.0 ) {
								discard;
							}
							frag_color = vec4( 0.0, 0.5, 1.0, u_opacity );
						}
					`,
				},
			],
		);
		program.use();

		const renderObject = createRenderRectObject( ctx, program );

		renderObject.addUniform( `u_resolution`, `2f`, [ mapWidth * 16, mapHeight * 16 ] );
		renderObject.addUniform( `u_opacity`, `1f`, [ 0.75 ] );

		return Object.freeze( {
			render: renderObject.render,
			updateDimensions: ( width: number, height: number ) => {
				program.use();
				renderObject.addUniform( `u_resolution`, `2f`, [ width * 16, height * 16 ] );
			},
			updateOpacity: ( opacity: number ) => {
				program.use();
				renderObject.addUniform( `u_opacity`, `1f`, [ opacity ] );
			},
		} );
	} )();

	const selectedObject = ( () => {
		const program = createShaderProgram(
			ctx,
			[
				{
					type: ShaderType.VERTEX_SHADER,
					source: `#version 300 es

						in vec2 a_position;
						in vec3 a_modelx;
						in vec3 a_modely;
						in vec3 a_modelz;

						void main() {
							mat3 model = mat3(
								a_modelx,
								a_modely,
								a_modelz
							);
							gl_Position = vec4( vec3( a_position, 1.0 ) * model, 1.0 );
						}
					`,
				},
				{
					type: ShaderType.FRAGMENT_SHADER,
					source: `#version 300 es

						precision mediump float;

						out vec4 frag_color;

						void main() {
							frag_color = vec4( 0.0, 0.5, 1.0, 0.5 );
						}
					`,
				},
			],
		);
		program.use();

		const renderObject = createRenderRectObject( ctx, program );

		let canvasWidth = mapWidth;
		let canvasHeight = mapHeight;
		let rects: Rect[] = [];

		const instanceVbo = ctx.createBuffer();

		const updateModels = () => {
			const modelsList: number[] = [];
			for ( let i = 0; i < rects.length; ++i ) {
				const rect = rects[ i ];
				const {
					x,
					y,
					width,
					height,
				} = rect;
				const modelWidth = width / canvasWidth;
				const modelHeight = height / canvasHeight;
				const model = createMat3()
					.translate( [
						-1 + modelWidth + ( 2 / canvasWidth ) * x,
						1 - modelHeight - ( 2 / canvasHeight ) * y,
					] )
					.scale( [ modelWidth, modelHeight ] )
					.getList();
				for ( let j = 0; j < model.length; ++j ) {
					modelsList.push( model[ j ] );
				}
			}

			ctx.bindBuffer( ctx.ARRAY_BUFFER, instanceVbo );
			ctx.bufferData(
				ctx.ARRAY_BUFFER,
				new Float32Array( modelsList ),
				ctx.DYNAMIC_DRAW,
			);
		};

		updateModels();

		[ `x`, `y`, `z` ].forEach( ( name, i ) => {
			renderObject.addInstanceAttribute( `a_model${ name }`, 3, ctx.FLOAT, false, 36, i * 12 );
		} );

		return Object.freeze( {
			render: () => renderObject.renderInstances( rects.length ),
			updateCanvas: ( newWidth: number, newHeight: number ) => {
				program.use();
				canvasWidth = newWidth;
				canvasHeight = newHeight;
				updateModels();
			},
			setSelected: ( object: MapObject | null, objectType: ObjectType ) => {
				program.use();
				const typeFactory = getBlockTypeFactory( objectType );
				rects = object === null
					? []
					: typeFactory[ object.type() ].generateHighlight( object );
				updateModels();
			},
		} );
	} )();

	const selectedTile = ( () => {
		const program = createShaderProgram(
			ctx,
			[
				{
					type: ShaderType.VERTEX_SHADER,
					source: `#version 300 es

						in vec2 a_position;

						uniform mat3 u_model;

						void main() {
							gl_Position = vec4( vec3( a_position, 1.0 ) * u_model, 1.0 );
						}
					`,
				},
				{
					type: ShaderType.FRAGMENT_SHADER,
					source: `#version 300 es

						precision mediump float;

						out vec4 frag_color;

						void main() {
							frag_color = vec4( 0.0, 0.5, 1.0, 0.5 );
						}
					`,
				},
			],
		);
		program.use();

		const renderObject = createRenderRectObject( ctx, program );

		let width = mapWidth;
		let height = mapHeight;
		let x = 0;
		let y = 0;

		const updateModel = () => {
			const modelWidth = 1 / width;
			const modelHeight = 1 / height;
			const model = createMat3()
				.translate( [
					-1 + modelWidth + ( 2 / width ) * x,
					1 - modelHeight - ( 2 / height ) * y,
				] )
				.scale( [ modelWidth, modelHeight ] );
			renderObject.addUniform( `u_model`, `3fv`, model.getList() );
		};

		updateModel();

		return Object.freeze( {
			render: renderObject.render,
			updateDimensions: ( newWidth: number, newHeight: number ) => {
				program.use();
				width = newWidth;
				height = newHeight;
				updateModel();
			},
			updatePosition: ( newX: number, newY: number ) => {
				program.use();
				x = newX;
				y = newY;
				updateModel();
			},
		} );
	} )();

	let isATileSelected: boolean = false;
	let isAnObjectSelected: boolean = false;

	return Object.freeze( {
		changeMap: ( map: LvMap ) => {
			const props = map.getProps();
			const { backgroundLayers, blocks, foregroundLayers, sprites } = props;
			mapWidth = props.width;
			mapHeight = props.height;
			selectedPalette = props.palette;

			ctx.viewport( 0, 0, mapWidth * 16, mapHeight * 16 );
			gridLines.updateDimensions( mapWidth, mapHeight );

			blockRenderer = createObjectRenderer(
				ctx,
				palettes,
				graphics,
				ObjectType.block,
				selectedPalette,
				mapWidth,
				mapHeight,
				blocks,
			);

			spriteRenderer = createObjectRenderer(
				ctx,
				palettes,
				graphics,
				ObjectType.sprite,
				selectedPalette,
				mapWidth,
				mapHeight,
				sprites,
			);

			backgroundLayerRenderers = backgroundLayers.map( ( layer: Layer ) => createLayerRenderer(
				ctx,
				palettes,
				graphics,
				selectedPalette,
				mapWidth,
				mapHeight,
				layer,
			) );

			foregroundLayerRenderers = foregroundLayers.map( ( layer: Layer ) => createLayerRenderer(
				ctx,
				palettes,
				graphics,
				selectedPalette,
				mapWidth,
				mapHeight,
				layer,
			) );
		},
		render: () => {
			ctx.clear( ctx.COLOR_BUFFER_BIT | ctx.DEPTH_BUFFER_BIT );
			ctx.clearColor( 0.0, 0.0, 0.0, 0.0 );
			backgroundColorRenderer.render();
			backgroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.render();
			} );
			blockRenderer.render();
			spriteRenderer.render();
			foregroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.render();
			} );
			gridLines.render();
			if ( isAnObjectSelected ) {
				selectedObject.render();
			}
			if ( isATileSelected ) {
				selectedTile.render();
			}
		},
		updateAnimationFrame: ( frame: number ) => {
			blockRenderer.updateAnimationFrame( frame );
		},
		updateBackground: ( selectedLayer: number, backgroundLayers: LayerList ) => {
			backgroundLayerRenderers[ selectedLayer ] = createLayerRenderer(
				ctx,
				palettes,
				graphics,
				selectedPalette,
				mapWidth,
				mapHeight,
				backgroundLayers.get( selectedLayer ),
			);
		},
		updateBackgroundColor: ( backgroundColor: BackgroundColor ) => {
			backgroundColorRenderer = createBackgroundColorRenderer(
				ctx,
				backgroundColor,
			);
		},
		updateBlocks: ( blocks: readonly MapObject[] ) => {
			blockRenderer.updateObjects( blocks );
		},
		updateDimensions: ( width: number, height: number, magnification: number ) => {
			mapWidth = width;
			mapHeight = height;
			ctx.viewport( 0, 0, width * 16 * magnification, height * 16 * magnification );
			blockRenderer.updateDimensions( width, height );
			spriteRenderer.updateDimensions( width, height );
			backgroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.updateDimensions( width, height );
			} );
			foregroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.updateDimensions( width, height );
			} );
			gridLines.updateDimensions( width, height );
			selectedObject.updateCanvas( width, height );
			selectedTile.updateDimensions( width, height );
		},
		updateForeground: ( selectedLayer: number, foregroundLayers: LayerList ) => {
			foregroundLayerRenderers[ selectedLayer ] = createLayerRenderer(
				ctx,
				palettes,
				graphics,
				selectedPalette,
				mapWidth,
				mapHeight,
				foregroundLayers.get( selectedLayer ),
			);
		},
		updateGridOpacity: ( opacity: number ) => {
			gridLines.updateOpacity( opacity );
		},
		updatePalette: ( palette: number ) => {
			selectedPalette = palette;
			blockRenderer.updatePalette( selectedPalette );
			spriteRenderer.updatePalette( selectedPalette );
			backgroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.updatePalette( selectedPalette );
			} );
			foregroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.updatePalette( selectedPalette );
			} );
		},
		updateSprites: ( sprites: readonly MapObject[] ) => {
			spriteRenderer.updateObjects( sprites );
		},
		setSelectedLayer: ( editorMode: MapEditorMode | null, selectedLayer: number | null ) => {
			blockRenderer.setSelectedLayer( editorMode === MapEditorMode.block );
			spriteRenderer.setSelectedLayer( editorMode === MapEditorMode.sprite );
			if ( editorMode === MapEditorMode.background ) {
				backgroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer, i: number ) => {
					layerRenderer.setSelectedLayer( selectedLayer === i );
				} );
			} else {
				backgroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
					layerRenderer.setSelectedLayer( false );
				} );
			}
			if ( editorMode === MapEditorMode.foreground ) {
				foregroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer, i: number ) => {
					layerRenderer.setSelectedLayer( selectedLayer === i );
				} );
			} else {
				foregroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
					layerRenderer.setSelectedLayer( false );
				} );
			}
		},
		setSelectedObject: ( object: MapObject | null, objectType: ObjectType ) => {
			isAnObjectSelected = object !== null;
			if ( isAnObjectSelected ) {
				selectedObject.setSelected( object, objectType );
			}
		},
		setSelectedTile: ( x: number | null, y: number | null ) => {
			isATileSelected = x !== null && y !== null;
			if ( x !== null && y !== null ) {
				selectedTile.updatePosition( x, y );
			}
		},
		updateScrollX: ( windowScrollX: number ) => {
			backgroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.updateScrollX( windowScrollX );
			} );
			foregroundLayerRenderers.forEach( ( layerRenderer: LayerRenderer ) => {
				layerRenderer.updateScrollX( windowScrollX );
			} );
		},
	} );
};

export { createMapRenderer };
