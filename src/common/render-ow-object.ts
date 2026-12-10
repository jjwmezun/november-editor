import {
	GraphicsEntry,
	GraphicTile,
	MapObject,
	OverworldLayerType,
	OverworldObjectRenderer,
	PaletteList,
	ShaderType,
} from './types';
import {
	createRenderTextureObject,
	createShaderProgram,
} from './render';
import { createMat3 } from './mat';
import { getOverworldTypeFactory } from './objects';

function createOWObjectRenderer(
	ctx: WebGL2RenderingContext,
	type: OverworldLayerType,
	palettes: PaletteList,
	graphics: GraphicsEntry,
	selectedPalette: number,
	isSelected: boolean,
	objects: readonly MapObject[],
	mapWidth: number,
	mapHeight: number,
): OverworldObjectRenderer {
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

					out vec2 v_texture_coords;

					uniform float u_animation;
					uniform vec2 u_scroll;

					void main() {
						mat3 model = mat3(
							a_modelx,
							a_modely,
							a_modelz
						);
						vec4 position = vec4( vec3( a_position, 1.0 ) * model, 1.0 );
						gl_Position = vec4( position.xy, 1.0, 1.0 );
						mat3 texmodel = mat3(
							a_texmodelx,
							a_texmodely,
							a_texmodelz
						);
						float animation = 0.0;
						if ( a_animation > 0.0 ) {
							animation = mod( floor( u_animation / 8.0 ), a_animation ) / 64.0;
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
	const tilesetTexture = graphics.createTexture( ctx, 1 );
	renderObject.addTextureUniform( `u_palette_texture`, 0, paletteTexture );
	renderObject.addTextureUniform( `u_tileset_texture`, 1, tilesetTexture );

	// Init palette index uniform.
	program.setUniform1f( `u_palette_index`, selectedPalette );
	program.setUniform1f( `u_alpha`, isSelected ? 1.0 : 0.5 );
	program.setUniform1f( `u_animation`, 0 );

	const instanceVbo = ctx.createBuffer();

	let canvasWidth = mapWidth * 16;
	let canvasHeight = mapHeight * 16;
	let tiles: GraphicTile[] = [];

	const updateModels = () => {
		const modelsList: number[] = tiles.reduce(
			( acc: number[], tile: GraphicTile ) => {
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
					] );
				const texmodel = createMat3()
					.translate( [
						srcx / graphics.getWidthBlocks(),
						srcy / graphics.getHeightBlocks(),
					] )
					.scale( [
						1 / ( graphics.getWidthBlocks() / srcWidth ),
						1 / ( graphics.getHeightBlocks() / srcHeight ),
					] );
				return acc.concat( model.getList().concat( texmodel.getList() ) ).concat( animation );
			},
			[],
		);

		ctx.bindBuffer( ctx.ARRAY_BUFFER, instanceVbo );
		ctx.bufferData(
			ctx.ARRAY_BUFFER,
			new Float32Array( modelsList ),
			ctx.DYNAMIC_DRAW,
		);
	};

	updateModels();

	[ `x`, `y`, `z` ].forEach( ( name, i ) => {
		renderObject.addInstanceAttribute( `a_model${ name }`, 3, ctx.FLOAT, false, 76, i * 12 );
	} );

	[ `x`, `y`, `z` ].forEach( ( name, i ) => {
		renderObject.addInstanceAttribute( `a_texmodel${ name }`, 3, ctx.FLOAT, false, 76, 36 + i * 12 );
	} );
	renderObject.addInstanceAttribute( `a_animation`, 1, ctx.FLOAT, false, 76, 72 );

	const updateObjects = ( objects: readonly MapObject[] ) => {
		program.use();
		const typeFactory = getOverworldTypeFactory( type );
		tiles = objects.reduce(
			( acc: GraphicTile[], object: MapObject ) => {
				// Ignore hidden tiles.
				return ( object.hidden() )
					? acc
					: acc.concat( typeFactory[ object.type() ].generateTiles( object ) );
			},
			[],
		);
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
		updateDimensions: ( width: number, height: number ) => {
			program.use();
			canvasWidth = width * 16;
			canvasHeight = height * 16;
			updateModels();
		},
		updateObjects,
		updatePalette: ( palette: number ) => {
			program.use();
			program.setUniform1f( `u_palette_index`, palette );
		},
	} );
}

export default createOWObjectRenderer;
