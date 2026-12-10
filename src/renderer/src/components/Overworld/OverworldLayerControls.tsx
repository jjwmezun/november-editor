// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { SyntheticEvent } from "react";

import { OverworldLayerControlsProps, OverworldLayerType } from "../../../../common/types";

function OverworldLayerControls( props: OverworldLayerControlsProps ): React.ReactElement {
	const { overworldEditorMode, setOverworldEditorMode } = props;

	const generateEditorModeChanger = ( mode: OverworldLayerType ) => (): void => {
		setOverworldEditorMode( mode );
	};

	return <div>
		<h2>Layer controls:</h2>
		<ul>
			<li>
				<button
					disabled={ overworldEditorMode === OverworldLayerType.block }
					onClick={ generateEditorModeChanger( OverworldLayerType.block ) }
				>
					Blocks
				</button>
			</li>
			<li>
				<button
					disabled={ overworldEditorMode === OverworldLayerType.sprite }
					onClick={ generateEditorModeChanger( OverworldLayerType.sprite ) }
				>
					Sprites
				</button>
			</li>
		</ul>
	</div>;
}

export default OverworldLayerControls;
