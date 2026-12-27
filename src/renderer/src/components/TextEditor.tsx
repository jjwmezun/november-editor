import { ReactElement, useState } from "react";
import {
	GraphicsEntry,
	PaletteSystem,
	Text,
} from "../../../common/types";
import TextStringEditor from "./TextStringEditor";
import TextCharacterEditor from "./TextCharacterEditor";

interface TextEditorProps {
	exitMode: () => void;
	setText: ( text: Text ) => void;
	text: Text,
	graphics: GraphicsEntry;
	palettes: PaletteSystem;
}

enum TextEditorTab {
	string = `string`,
	character = `character`,
}

const TextEditor = ( props: TextEditorProps ): ReactElement => {
	const { exitMode, graphics, palettes, setText, text } = props;

	const [ selectedTab, setSelectedTab ] = useState( TextEditorTab.string );

	return <div>
		<h1>Text Editor</h1>
		<div>
			<button
				disabled={ selectedTab === TextEditorTab.string }
				onClick={ () => setSelectedTab( TextEditorTab.string ) }
			>
				String
			</button>
			<button
				disabled={ selectedTab === TextEditorTab.character }
				onClick={ () => setSelectedTab( TextEditorTab.character ) }
			>
				Character
			</button>
		</div>
		{ selectedTab === TextEditorTab.string && <TextStringEditor
			setText={ setText }
			text={ text }
		/> }
		{ selectedTab === TextEditorTab.character && <TextCharacterEditor
			graphics={ graphics }
			palettes={ palettes }
			setText={ setText }
			text={ text }
		/> }
		<button onClick={ exitMode }>← Back</button>
	</div>;
};

export default TextEditor;
