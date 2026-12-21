import {
	Graphics,
	LayerType,
	LayerRenderer,
	PaletteList,
	ShaderType,
	Layer,
} from './types';
import { createMat3 } from './mat';
import {
	createRenderTextureObject,
	createShaderProgram,
	createTexture,
} from './render';

interface Raindrop {
	h: number;
	vy: number;
	x: number;
	y: number;
}

const createImageLayerRenderer = (
	ctx: WebGL2RenderingContext,
	palettes: PaletteList,
	graphics: Graphics,
	selectedPalette: number,
	mapWidth: number,
	mapHeight: number,
	layer: Layer,
): LayerRenderer => {
	const imageData = layer.getImageData();

	const program = createShaderProgram(
		ctx,
		[
			{
				type: ShaderType.VERTEX_SHADER,
				source: `#version 300 es

					in vec2 a_position;
					in vec2 a_texture_coords;

					out vec2 v_texture_coords;

					uniform mat3 u_model;
					uniform mat3 u_texmodel;

					void main() {
						vec3 pos = vec3( a_position, 1.0 ) * u_model;
						gl_Position = vec4( pos.xy, 0.0, 1.0 );
						vec3 texCoords = vec3( a_texture_coords, 1.0 ) * u_texmodel;
						v_texture_coords = texCoords.xy;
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
					uniform sampler2D u_background_texture;
					uniform float u_palette_index;
					uniform float u_alpha;

					void main() {
						float u_palette_count = ${ palettes.getLength() }.0;
						float color_index = texture( u_background_texture, v_texture_coords ).x;
						if ( color_index == 0.0 ) {
							discard;
							return;
						}
						frag_color = texture(
							u_palette_texture,
							vec2(
								color_index,
								u_palette_index / u_palette_count
							)
						);
						frag_color.a *= u_alpha;
					}
				`,
			},
		],
	);

	const renderObject = createRenderTextureObject( ctx, program );

	// Setup textures.
	const paletteTexture = palettes.createTexture( ctx, 0 );

	renderObject.addTextureUniform( `u_palette_texture`, 0, paletteTexture );
	renderObject.addUniform( `u_alpha`, `1f`, 1 );

	// Init palette index uniform.
	program.setUniform1f( `u_palette_index`, selectedPalette );

	let canvasWidth = mapWidth * 16;
	let canvasHeight = mapHeight * 16;
	let backgroundTextureIndex = imageData.getGraphics();
	let textureWidth = 0;
	let textureHeight = 0;

	const updateBackgroundTexture = () => {
		const textureIndex = 3;
		const pixels = graphics.backgrounds[ backgroundTextureIndex ].getPixels();
		textureWidth = graphics.backgrounds[ backgroundTextureIndex ].getWidthPixels();
		textureHeight = graphics.backgrounds[ backgroundTextureIndex ].getHeightPixels();
		const backgroundTexture = createTexture( ctx, textureIndex, pixels, textureWidth, textureHeight );
		renderObject.addTextureUniform( `u_background_texture`, textureIndex, backgroundTexture );
	};

	const updateModels = () => {
		const texmodelWidth = Math.ceil( canvasWidth / textureWidth );
		const texmodelHeight = Math.ceil( canvasHeight / textureHeight );
		const modelWidth = textureWidth * texmodelWidth / canvasWidth;
		const modelHeight = textureHeight * texmodelHeight / canvasHeight;
		const model = createMat3()
			.scale( [ modelWidth, modelHeight ] );
		const texmodel = createMat3()
			.scale( [ texmodelWidth, texmodelHeight ] );
		renderObject.addUniform( `u_model`, `mat3`, model.getList() );
		renderObject.addUniform( `u_texmodel`, `mat3`, texmodel.getList() );
	};

	updateBackgroundTexture();
	updateModels();

	return Object.freeze( {
		render: () => {
			program.use();
			renderObject.render();
		},
		setSelectedLayer: ( isSelected: boolean ) => {
			program.use();
			program.setUniform1f( `u_alpha`, isSelected ? 1 : 0.5 );
		},
		updateAnimationFrame: () => null,
		updateBackground: ( background: number ) => {
			program.use();
			backgroundTextureIndex = background;
			updateBackgroundTexture();
			updateModels();
		},
		updateDimensions: ( width: number, height: number ) => {
			program.use();
			canvasWidth = width * 16;
			canvasHeight = height * 16;
			updateModels();
		},
		updateObjects: () => null,
		updatePalette: ( palette: number ) => {
			program.use();
			program.setUniform1f( `u_palette_index`, palette );
		},
		updateScrollX: () => null,
	} );
};

const createBlankLayerRenderer = (): LayerRenderer => Object.freeze( {
	render: () => null,
	setSelectedLayer: () => null,
	updateAnimationFrame: () => null,
	updateBackground: () => null,
	updateDimensions: () => null,
	updateObjects: () => null,
	updatePalette: () => null,
	updateScrollX: () => null,
} );

const createRainLayerRenderer = (
	ctx: WebGL2RenderingContext,
	palettes: PaletteList,
	selectedPalette: number,
	mapWidth: number,
	mapHeight: number,
): LayerRenderer => {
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
						vec4 position = vec4( vec3( a_position, 1.0 ) * model, 1.0 );
						gl_Position = vec4( position.xy, 0.5, 1.0 );
					}
				`,
			},
			{
				type: ShaderType.FRAGMENT_SHADER,
				source: `#version 300 es

					precision mediump float;

					out vec4 frag_color;

					uniform sampler2D u_palette_texture;
					uniform float u_palette_index;
					uniform float u_color_index;
					uniform float u_alpha;

					void main() {
						float u_palette_count = ${ palettes.getLength() }.0;
						frag_color = texture(
							u_palette_texture,
							vec2(
								u_color_index / 8.0,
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

	renderObject.addTextureUniform( `u_palette_texture`, 0, paletteTexture );

	// Init palette index uniform.
	program.setUniform1f( `u_palette_index`, selectedPalette );
	program.setUniform1f( `u_color_index`, 5 );
	program.setUniform1f( `u_alpha`, 0.5 );

	const instanceVbo = ctx.createBuffer();

	const generateRandomDrop = ( x: number ): Raindrop => {
		const h = Math.random() * 128 + 8;
		return {
			x: x,
			y: -h,
			h,
			vy: Math.random()* 4,
		};
	};

	let canvasWidth = mapWidth * 16;
	let canvasHeight = mapHeight * 16;
	const raindrops: Raindrop[] = [];

	for ( let i = 0; i < mapWidth * 16; i += 2 ) {
		raindrops.push( generateRandomDrop( i ) );
	}

	const generateTileModel = ( drop: Raindrop ) => {
		const {
			x,
			y,
			h,
		} = drop;
		const modelWidth = ( 1 / canvasWidth ) * 1;
		const modelHeight = ( 1 / canvasHeight ) * h;
		const model = createMat3()
			.translate( [
				-1 + ( 1 + ( 2 / 1 ) * x ) * modelWidth,
				1 - ( 1 + ( 2 / h ) * y ) * modelHeight,
			] )
			.scale( [
				modelWidth,
				modelHeight,
			] );
		return model.getList();
	};

	const updateModels = () => {
		// Generate models list based on tiles.
		const modelsList = [];
		for ( let i = 0; i < raindrops.length; ++i ) {
			raindrops[ i ].y += raindrops[ i ].vy;
			if ( raindrops[ i ].y > canvasHeight ) {
				raindrops[ i ] = generateRandomDrop( raindrops[ i ].x );
			}

			const model = generateTileModel( raindrops[ i ] );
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
		renderObject.addInstanceAttribute( `a_model${ name }`, 3, ctx.FLOAT, false, 12 * 3, i * 12 );
	} );

	return Object.freeze( {
		render: () => {
			program.use();
			renderObject.renderInstances( raindrops.length );
		},
		setSelectedLayer: ( isSelected: boolean ) => {
			program.use();
			program.setUniform1f( `u_alpha`, isSelected ? 1 : 0.5 );
		},
		updateAnimationFrame: () => {
			program.use();
			updateModels();
		},
		updateBackground: () => null,
		updateDimensions: ( width: number, height: number ) => {
			program.use();
			canvasWidth = width * 16;
			canvasHeight = height * 16;
			updateModels();
		},
		updateObjects: () => null,
		updatePalette: ( palette: number ) => {
			program.use();
			program.setUniform1f( `u_palette_index`, palette );
		},
		updateScrollX: () => null,
	} );
};

const createLayerRenderer = (
	ctx: WebGL2RenderingContext,
	palettes: PaletteList,
	graphics: Graphics,
	selectedPalette: number,
	mapWidth: number,
	mapHeight: number,
	layer: Layer,
): LayerRenderer => {
	switch ( layer.getType() ) {
		case ( LayerType.empty ):
			return createBlankLayerRenderer();
		case ( LayerType.image ):
			return createImageLayerRenderer(
				ctx,
				palettes,
				graphics,
				selectedPalette,
				mapWidth,
				mapHeight,
				layer,
			);
		case ( LayerType.rain ):
		case ( LayerType.snow ):
			return createRainLayerRenderer(
				ctx,
				palettes,
				selectedPalette,
				mapWidth,
				mapHeight,
			);
	}

	throw new Error( `Invalid layer type: ${ layer.getType() }` );
};

export default createLayerRenderer;
