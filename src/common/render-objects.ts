import { getBlockTypeFactory } from './objects';
import {
	Graphics,
	GraphicsTilesets,
	GraphicTile,
	MapObject,
	ObjectRenderer,
	ObjectType,
	PaletteList,
	ShaderType,
} from './types';
import { createMat3 } from './mat';
import {
	createRenderTextureObject,
	createShaderProgram,
	createTexture,
} from './render';
import { convertDegreesToRadians } from './utils';

const createObjectRenderer = (
	ctx: WebGL2RenderingContext,
	palettes: PaletteList,
	graphics: Graphics,
	objectType: ObjectType,
	selectedPalette: number,
	mapWidth: number,
	mapHeight: number,
	objects: readonly MapObject[],
): ObjectRenderer => {
	const program = createShaderProgram(
		ctx,
		[
			{
				type: ShaderType.VERTEX_SHADER,
				source: `#version 300 es

					in vec2 a_position;
					in vec2 a_texture_coords;
					in vec3 a_modelx;
					in vec3 a_modely;
					in vec3 a_modelz;
					in vec3 a_texmodelx;
					in vec3 a_texmodely;
					in vec3 a_texmodelz;
					in float a_animation;
					in float a_priority;
					in float a_animation_speed;

					out vec2 v_texture_coords;

					uniform float u_animation;

					void main() {
						mat3 model = mat3(
							a_modelx,
							a_modely,
							a_modelz
						);
						vec4 position = vec4( vec3( a_position, 1.0 ) * model, 1.0 );
						gl_Position = vec4( position.xy, a_priority, 1.0 );
						mat3 texmodel = mat3(
							a_texmodelx,
							a_texmodely,
							a_texmodelz
						);
						float animation = 0.0;
						if ( a_animation > 0.0 ) {
							animation = mod( floor( u_animation / a_animation_speed ), a_animation ) / 64.0;
						}
						mat3 animation_model = mat3(
							vec3( 1.0, 0.0, animation ),
							vec3( 0.0, 1.0, 0.0 ),
							vec3( 0.0, 0.0, 1.0 )
						);
						vec3 coords = vec3( a_texture_coords, 1.0 ) * texmodel * animation_model;
						v_texture_coords = coords.xy;
					}
				`,
			},
			{
				type: ShaderType.FRAGMENT_SHADER,
				source: `#version 300 es

					precision mediump float;

					in vec2 v_texture_coords;

					out vec4 frag_color;

					uniform sampler2D u_palette_texture;
					uniform sampler2D u_tileset_texture;
					uniform float u_palette_index;
					uniform float u_alpha;

					void main() {
						float u_palette_count = ${ palettes.getLength() }.0;
						frag_color = texture(
							u_palette_texture,
							vec2(
								texture( u_tileset_texture, v_texture_coords ).x,
								u_palette_index / u_palette_count
							)
						);
						if ( frag_color.a == 0.0 )
						{
							discard;
						}
						frag_color.a *= u_alpha;
					}
				`,
			},
		],
	);

	const renderObject = createRenderTextureObject( ctx, program );

	// Setup textures.
	const paletteTexture = palettes.createTexture( ctx, 0 );

	const textureIndex = objectType === ObjectType.block ? 1 : 2;
	const tileset = objectType === ObjectType.sprite
		? graphics.tilesets[ GraphicsTilesets.sprites ]
		: graphics.tilesets[ GraphicsTilesets.global ];
	const pixels = tileset.getPixels();
	const tilesetTexture = createTexture(
		ctx,
		textureIndex,
		pixels,
		tileset.getWidthPixels(),
		tileset.getHeightPixels(),
	);
	const textureHeight = 64;
	const textureWidth = objectType === ObjectType.block ? 64 : 32;

	renderObject.addTextureUniform( `u_palette_texture`, 0, paletteTexture );
	renderObject.addTextureUniform( `u_tileset_texture`, textureIndex, tilesetTexture );

	// Init palette index uniform.
	program.setUniform1f( `u_palette_index`, selectedPalette );
	program.setUniform1f( `u_alpha`, 0.5 );
	program.setUniform1f( `u_animation`, 0 );

	const instanceVbo = ctx.createBuffer();

	let canvasWidth = mapWidth * 16;
	let canvasHeight = mapHeight * 16;
	let tiles: GraphicTile[] = [];

	const generateTileModel = ( tile: GraphicTile ) => {
		const {
			animation,
			srcHeight,
			srcWidth,
			srcx,
			srcy,
			x,
			y,
			flipx,
			flipy,
			priority,
			animationSpeed,
			rotate,
		} = tile;
		const modelWidth = ( 16 / canvasWidth ) * srcWidth;
		const modelHeight = ( 16 / canvasHeight ) * srcHeight;
		const model = createMat3()
			.translate( [
				-1 + ( 1 + ( 2 / srcWidth ) * x ) * modelWidth,
				1 - ( 1 + ( 2 / srcHeight ) * y ) * modelHeight,
			] )
			.scale( [
				modelWidth * ( flipx ? -1 : 1 ),
				modelHeight * ( flipy ? -1 : 1 ),
			] )
			.rotateZ( convertDegreesToRadians( -rotate ) );
		const texmodel = createMat3()
			.translate( [
				srcx / textureWidth,
				srcy / textureHeight,
			] )
			.scale( [
				1 / ( textureWidth / srcWidth ),
				1 / ( textureHeight / srcHeight ),
			] );
		return model.getList().concat( texmodel.getList() )
			.concat( animation )
			.concat( priority )
			.concat( animationSpeed );
	};

	const updateModels = () => {
		// Generate models list based on tiles.
		const modelsList = [];
		for ( let i = 0; i < tiles.length; ++i ) {
			const model = generateTileModel( tiles[ i ] );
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
		renderObject.addInstanceAttribute( `a_model${ name }`, 3, ctx.FLOAT, false, 84, i * 12 );
	} );

	[ `x`, `y`, `z` ].forEach( ( name, i ) => {
		renderObject.addInstanceAttribute( `a_texmodel${ name }`, 3, ctx.FLOAT, false, 84, 36 + i * 12 );
	} );
	renderObject.addInstanceAttribute( `a_animation`, 1, ctx.FLOAT, false, 84, 72 );
	renderObject.addInstanceAttribute( `a_priority`, 1, ctx.FLOAT, false, 84, 76 );
	renderObject.addInstanceAttribute( `a_animation_speed`, 1, ctx.FLOAT, false, 84, 80 );

	const updateTexture = objectType === ObjectType.block
		? () => {
			program.use();
			const tileset = graphics.tilesets[ GraphicsTilesets.global ];
			const pixels = tileset.getPixels();
			const tilesetTexture = createTexture(
				ctx,
				textureIndex,
				pixels,
				tileset.getWidthPixels(),
				tileset.getHeightPixels(),
			);
			renderObject.addTextureUniform( `u_tileset_texture`, textureIndex, tilesetTexture );
		}
		: () => null;

	const updateObjects = ( objects: readonly MapObject[] ) => {
		// Generate tiles from objects.
		const typeFactory = getBlockTypeFactory( objectType );
		tiles = [];
		for ( let i = 0; i < objects.length; ++i ) {
			const object = objects[ i ];
			const objectTiles = typeFactory[ object.type() ].generateTiles( object, [] );
			for ( let j = 0; j < objectTiles.length; ++j ) {
				const tile = objectTiles[ j ];
				tiles.push( tile );
			}
		}

		// Sort by priority.
		tiles.sort( ( a: GraphicTile, b: GraphicTile ) => b.priority - a.priority );

		updateModels();
	};

	updateObjects( objects );

	return Object.freeze( {
		render: () => {
			program.use();
			renderObject.renderInstances( tiles.length );
		},
		setSelectedLayer: ( isSelected: boolean ) => {
			program.use();
			program.setUniform1f( `u_alpha`, isSelected ? 1 : 0.5 );
		},
		updateAnimationFrame: ( frame: number ) => {
			program.use();
			program.setUniform1f( `u_animation`, frame );
		},
		updateBackground: () => null,
		updateDimensions: ( width: number, height: number ) => {
			program.use();
			canvasWidth = width * 16;
			canvasHeight = height * 16;
			updateModels();
		},
		updateObjects: ( objects: readonly MapObject[] ) => {
			program.use();
			updateObjects( objects );
		},
		updatePalette: ( palette: number ) => {
			program.use();
			program.setUniform1f( `u_palette_index`, palette );
		},
		updateTexture,
	} );
};

export {
	createObjectRenderer,
};
