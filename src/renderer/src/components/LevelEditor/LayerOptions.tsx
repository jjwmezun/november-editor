
import { SyntheticEvent } from 'react';
import {
	BlendMode,
	Graphics,
	Layer,
	LayerType,
} from '../../../../common/types';

import { blendModeNames, layerTypeNames } from '../../../../common/levels';

interface LayerOptionsProps {
	graphics: Graphics;
	selectedLayer: Layer;
	updateLayer: ( layer: Layer ) => void;
}

interface ImageLayerOptionsProps {
	graphics: Graphics;
	selectedLayer: Layer;
	updateLayer: ( layer: Layer ) => void;
}

const ImageLayerOptions = ( props: ImageLayerOptionsProps ) => {
	const { selectedLayer, graphics, updateLayer } = props;

	const imageData = selectedLayer.getImageData();

	const generateBackgroundGraphicsUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLSelectElement;
		const value = parseInt( target.value );
		updateLayer( imageData.changeGraphics( value ) );
	};

	const generateOffsetXUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeOffsetX( parseFloat( value ) ) );
	};

	const generateOffsetYUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeOffsetY( parseFloat( value ) ) );
	};

	const generateRepeatXUpdater = () => {
		const value = imageData.getRepeatX();
		updateLayer( imageData.changeRepeatX( ! value ) );
	};

	const generateRepeatYUpdater = () => {
		const value = imageData.getRepeatY();
		updateLayer( imageData.changeRepeatY( ! value ) );
	};

	const generateScrollXUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeScrollX( parseFloat( value ) ) );
	};

	const generateScrollYUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeScrollY( parseFloat( value ) ) );
	};

	const generateAlphaUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeAlpha( parseFloat( value ) ) );
	};

	const generateMoveXUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeMoveX( parseFloat( value ) ) );
	};

	const generateMoveYUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLInputElement;
		const value = target.value;
		updateLayer( imageData.changeMoveY( parseFloat( value ) ) );
	};

	const generateBlendModeUpdater = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLSelectElement;
		const value = target.value as BlendMode;
		updateLayer( imageData.changeBlendMode( value ) );
	};

	return <div>
		<div>
			<label>
				<span>Background Graphics:</span>
				<select
					value={ imageData.getGraphics() }
					onChange={ generateBackgroundGraphicsUpdater }
				>
					{ graphics.backgrounds.map( ( background, i ) => (
						<option key={ i } value={ i }>
							{ background.title() }
						</option>
					) ) }
				</select>
			</label>
		</div>
		<div>
			<label>
				<span>Scroll X:</span>
				<input
					type="number"
					value={ imageData.getScrollX() }
					onChange={ generateScrollXUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Scroll Y:</span>
				<input
					type="number"
					value={ imageData.getScrollY() }
					onChange={ generateScrollYUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Offset X:</span>
				<input
					type="number"
					value={ imageData.getOffsetX() }
					onChange={ generateOffsetXUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Offset Y:</span>
				<input
					type="number"
					value={ imageData.getOffsetY() }
					onChange={ generateOffsetYUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Repeat X:</span>
				<input
					type="checkbox"
					checked={ imageData.getRepeatX() }
					onChange={ generateRepeatXUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Repeat Y:</span>
				<input
					type="checkbox"
					checked={ imageData.getRepeatY() }
					onChange={ generateRepeatYUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Alpha:</span>
				<input
					max={ 1 }
					min={ 0 }
					step={ 0.1 }
					type="range"
					value={ imageData.getAlpha() }
					onChange={ generateAlphaUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Move X:</span>
				<input
					type="number"
					value={ imageData.getMoveX() }
					onChange={ generateMoveXUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Move Y:</span>
				<input
					type="number"
					value={ imageData.getMoveY() }
					onChange={ generateMoveYUpdater }
				/>
			</label>
		</div>
		<div>
			<label>
				<span>Blend Mode:</span>
				<select
					value={ imageData.getBlendMode() }
					onChange={ generateBlendModeUpdater }
				>
					{ Object.values( BlendMode ).map( ( mode, i ) => (
						<option key={ i } value={ mode }>
							{ blendModeNames[ mode ] }
						</option>
					) ) }
				</select>
			</label>
		</div>
	</div>;
};

const LayerOptions = ( props: LayerOptionsProps ) => {
	const { graphics, selectedLayer, updateLayer } = props;

	const type = selectedLayer.getType();

	const onUpdateType = ( e: SyntheticEvent ) => {
		const target = e.target as HTMLSelectElement;
		const value = target.value as LayerType;
		updateLayer( selectedLayer.changeType( value ) );
	};

	return <div>
		<h2>Layer Options</h2>
		<div>
			<label>Type:
				<select value={ type } onChange={ onUpdateType } >
					{ Object.keys( layerTypeNames ).map( ( key: string, i: number ) => (
						<option key={ i } value={ key }>
							{ layerTypeNames[ key as LayerType ] }
						</option>
					) ) }
				</select>
			</label>
		</div>
		{ type === `image` && <ImageLayerOptions
			graphics={ graphics }
			selectedLayer={ selectedLayer }
			updateLayer={ updateLayer }
		/> }
	</div>;
};

export { LayerOptions };
