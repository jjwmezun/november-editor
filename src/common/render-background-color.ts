import { BackgroundColor, BackgroundColorRenderer, BackgroundColorType, ShaderType } from './types';
import { createRenderGradientObject, createShaderProgram } from './render';

const createBackgroundColorRenderer = (
	ctx: WebGL2RenderingContext,
	backgroundColor: BackgroundColor,
): BackgroundColorRenderer => {
	const program = createShaderProgram(
		ctx,
		[
			{
				type: ShaderType.VERTEX_SHADER,
				source: `#version 300 es

					in vec2 a_position;
					in vec4 a_color;

					out vec4 v_color;

					void main() {
						v_color = a_color;
						gl_Position = vec4( a_position, 0.0, 1.0 );
					}
				`,
			},
			{
				type: ShaderType.FRAGMENT_SHADER,
				source: `#version 300 es

					precision mediump float;

					in vec4 v_color;

					out vec4 frag_color;

					void main() {
						frag_color = v_color;
					}
				`,
			},
		],
	);

	let topRightColor = backgroundColor.get1stColor();
	let bottomRightColor = backgroundColor.get1stColor();
	let bottomLeftColor = backgroundColor.get1stColor();
	let topLeftColor = backgroundColor.get1stColor();

	switch ( backgroundColor.getType() ) {
		case ( BackgroundColorType.toTop ):
			topRightColor = backgroundColor.get2ndColor();
			bottomRightColor = backgroundColor.get1stColor();
			bottomLeftColor = backgroundColor.get1stColor();
			topLeftColor = backgroundColor.get2ndColor();
		break;
		case ( BackgroundColorType.toTopRight ):
			topRightColor = backgroundColor.get2ndColor();
			bottomRightColor = backgroundColor.get1stColor();
			bottomLeftColor = backgroundColor.get1stColor();
			topLeftColor = backgroundColor.get1stColor();
		break;
		case ( BackgroundColorType.toRight ):
			topRightColor = backgroundColor.get2ndColor();
			bottomRightColor = backgroundColor.get2ndColor();
			bottomLeftColor = backgroundColor.get1stColor();
			topLeftColor = backgroundColor.get1stColor();
		break;
		case ( BackgroundColorType.toBottomRight ):
			topRightColor = backgroundColor.get1stColor();
			bottomRightColor = backgroundColor.get2ndColor();
			bottomLeftColor = backgroundColor.get1stColor();
			topLeftColor = backgroundColor.get1stColor();
		break;
		case ( BackgroundColorType.toBottom ):
			topRightColor = backgroundColor.get1stColor();
			bottomRightColor = backgroundColor.get2ndColor();
			bottomLeftColor = backgroundColor.get2ndColor();
			topLeftColor = backgroundColor.get1stColor();
		break;
		case ( BackgroundColorType.toBottomLeft ):
			topRightColor = backgroundColor.get1stColor();
			bottomRightColor = backgroundColor.get1stColor();
			bottomLeftColor = backgroundColor.get2ndColor();
			topLeftColor = backgroundColor.get1stColor();
		break;
		case ( BackgroundColorType.toLeft ):
			topRightColor = backgroundColor.get1stColor();
			bottomRightColor = backgroundColor.get1stColor();
			bottomLeftColor = backgroundColor.get2ndColor();
			topLeftColor = backgroundColor.get2ndColor();
		break;
		case ( BackgroundColorType.toTopLeft ):
			topRightColor = backgroundColor.get1stColor();
			bottomRightColor = backgroundColor.get1stColor();
			bottomLeftColor = backgroundColor.get1stColor();
			topLeftColor = backgroundColor.get2ndColor();
		break;
	}

	const renderObject = createRenderGradientObject(
		ctx,
		program,
		topRightColor,
		bottomRightColor,
		bottomLeftColor,
		topLeftColor,
	);

	return Object.freeze( {
		render: () => {
			renderObject.render();
		},
	} );
};

export default createBackgroundColorRenderer;
