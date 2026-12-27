import { useState } from "react";
import {
	CharacterEntry,
	GraphicsEntry,
	PaletteSystem,
	Text,
} from "../../../common/types";
import TileGrid from "./TileGrid";

interface TextCharacterEditorProps {
	graphics: GraphicsEntry;
	palettes: PaletteSystem;
	setText: ( text: Text ) => void;
	text: Text;
}

const TextCharacterEditor = ( props: TextCharacterEditorProps ) => {
	const { graphics, palettes, setText, text } = props;

	const [ selectedCharacter, setSelectedCharacter ] = useState( 0 );

	const selectedTile = text.getCharacter( selectedCharacter )
		.getY() * 64 + text.getCharacter( selectedCharacter ).getX();

	const generateCharacterUpdater = ( index: number ) => ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = e.target.value;
		setText( text.updateCharacter( index, value ) );
	};

	const addCharacter = () => {
		setText( text.addBlankCharacter() );
	};

	const selectCharacterPos = ( i: number ) => {
		const x = i % 64;
		const y = Math.floor( i / 64 );
		setText( text.setCharacterX( selectedCharacter, x ).setCharacterY( selectedCharacter, y ) );
	};

	console.log( selectedCharacter );

	return <div>
		<h2>Character Editor</h2>
		<TileGrid
			graphics={ graphics }
			palettes={ palettes }
			selectedPalette={ 0 }
			selectedTile={ selectedTile }
			setSelectedTile={ selectCharacterPos }
		/>
		{ text.getCharacterList().map( ( entry: CharacterEntry, index: number ) => <div key={ index }>
			<input
				type="text"
				value={ entry.getCharacter() }
				onChange={ generateCharacterUpdater( index ) }
				onFocus={ () => setSelectedCharacter( index ) }
			/> –
			<span>X: { entry.getX() },</span>
			<span>Y: { entry.getY() }</span>
			<button onClick={ () => setText( text.removeCharacter( index ) ) }>Remove</button>
		</div> ) }
		<div>
			<button onClick={ addCharacter }>Add Character</button>
		</div>
	</div>;
};

export default TextCharacterEditor;
