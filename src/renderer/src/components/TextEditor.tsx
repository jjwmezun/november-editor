import { ReactElement, useState } from "react";
import {
	get1stLevelOfCircle,
	getLastLevelOfCircle,
} from '../../../common/circles';
import { circlesPerGame, levelCount } from "../../../common/constants";
import {
	Text,
	TextGeneralEntry,
	TextGeneralKey,
	TextGoalEntry,
	TextGoalKey,
} from "../../../common/types";

interface TextEditorProps {
	exitMode: () => void;
	setText: ( text: Text ) => void;
	text: Text,
}

interface TextLevelMessagesEditorProps {
	setText: ( text: Text ) => void;
	text: Text;
}

interface TextLevelNamesEditorProps {
	setText: ( text: Text ) => void;
	text: Text;
}

interface TextPaletteNameEditorProps {
	setText: ( text: Text ) => void;
	text: Text;
}

const TextLevelMessagesEditor = ( props: TextLevelMessagesEditorProps ) => {
	const { setText, text } = props;

	const [ selectedMessage, setSelectedMessage ] = useState<number | null>( null );

	const generateLevelMessageUpdater = ( e: React.ChangeEvent<HTMLTextAreaElement> ) => {
		if ( selectedMessage === null ) {
			return;
		}
		const value = e.target.value.toUpperCase();
		setText( text.updateLevelMessage( selectedMessage, value ) );
	};

	const selectMessage = ( e: React.ChangeEvent<HTMLSelectElement> ) => {
		const value = parseInt( e.target.value, 10 );
		setSelectedMessage( value === -1 ? null : value );
	};

	const addMessage = () => {
		setText( text.addLevelMessage() );
	};

	return <div>
		<h2>Level Messages</h2>
		<select value={ selectedMessage === null ? -1 : selectedMessage } onChange={ selectMessage }>
			<option value={ -1 }>Select a message</option>
			{ text.getLevelMessagesList().map( ( message: string, i: number ) => <option key={ i } value={ i }>
				{ message }
			</option> ) }
		</select>
		<button
			onClick={ addMessage }
		>
			Add new message
		</button>
		<div>
			{ selectedMessage !== null && <textarea
				rows={ 8 }
				value={ text.getLevelMessage( selectedMessage ) }
				onChange={ generateLevelMessageUpdater }
			/> }
		</div>
	</div>;
};

const TextLevelNamesEditor = ( props: TextLevelNamesEditorProps ) => {
	const { setText, text } = props;

	const [ selectedGame, setSelectedGame ] = useState( 0 );
	const [ selectedCircle, setSelectedCircle ] = useState( 0 );

	const generateLevelNameUpdater = ( levelIndex: number ) => ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = e.target.value.toUpperCase();
		setText( text.updateLevelName( levelIndex, value ) );
	};

	const firstLevel = get1stLevelOfCircle( selectedGame, selectedCircle );
	const lastLevel = getLastLevelOfCircle( selectedGame, selectedCircle ) + 1;

	return <div>
		<h2>Level Names</h2>
		<ul>
			<li>
				<button
					disabled={ selectedGame === 0 }
					onClick={ () => setSelectedGame( 0 ) }
				>
					Main Adventure
				</button>
			</li>
			<li>
				<button
					disabled={ selectedGame === 1 }
					onClick={ () => setSelectedGame( 1 ) }
				>
					Shrouded Stages
				</button>
			</li>
		</ul>
		<ul>
			{ Array.from( { length: circlesPerGame } ).map( ( _, i ) => <li key={ i }>
				<button
					disabled={ selectedCircle === i }
					onClick={ () => setSelectedCircle( i ) }
				>
					Circle { i }
				</button>
			</li> ) }
		</ul>
		<div>
			{ Array.from( { length: levelCount } ).slice( firstLevel, lastLevel ).map( ( level, i ) => <li key={ i }>
				<span>
					{ `${ `0123456789ABCDEF`[ i % 16 ] } – ${ selectedCircle } – ` }
					<input
						type="text"
						value={ text.getLevelName( firstLevel + i ) }
						onChange={ generateLevelNameUpdater( firstLevel + i ) }
					/>
				</span>
			</li> ) }
		</div>
	</div>;
};

const TextPaletteNameEditor = ( props: TextPaletteNameEditorProps ) => {
	const { setText, text } = props;

	const generateMainPaletteUpdater = ( index: number ) => ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = e.target.value.toUpperCase();
		setText( text.updatePaletteNameMain( index, value ) );
	};

	const generateOverworldPaletteUpdater = ( index: number ) => ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = e.target.value.toUpperCase();
		setText( text.updatePaletteNameOverworld( index, value ) );
	};

	return <div>
		<h2>Palette Names</h2>
		<h3>Main Palettes</h3>
		<ul>
			{ text.getPaletteNamesMainList().map( ( paletteName: string, i: number ) => <li key={ i }>
				<input
					type="text"
					value={ paletteName }
					onChange={ generateMainPaletteUpdater( i ) }
				/>
			</li> ) }
		</ul>
		<h3>O’erworld Palettes</h3>
		<ul>
			{ text.getPaletteNamesOverworldList().map( ( paletteName: string, i: number ) => <li key={ i }>
				<input
					type="text"
					value={ paletteName }
					onChange={ generateOverworldPaletteUpdater( i ) }
				/>
			</li> ) }
		</ul>
	</div>;
};

const TextEditor = ( props: TextEditorProps ): ReactElement => {
	const { exitMode, setText, text } = props;

	const generateGeneralUpdater = ( key: TextGeneralKey ) => ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = e.target.value.toUpperCase();
		setText( text.updateGeneral( key, value ) );
	};
	const generateGoalUpdater = ( key: TextGoalKey ) => ( e: React.ChangeEvent<HTMLInputElement> ) => {
		const value = e.target.value.toUpperCase();
		setText( text.updateGoal( key, value ) );
	};

	return <div>
		<h1>Text Editor</h1>
		<div>
			<h2>General</h2>
			{ text.getGeneralList().map( ( v: TextGeneralEntry, i: number ) => <div key={ i }>
				<label>
					{ v.getTitle() }:
					<input type="text" value={ v.getValue() } onChange={ generateGeneralUpdater( v.getKey() ) } />
				</label>
			</div> ) }
		</div>
		<TextLevelNamesEditor
			setText={ setText }
			text={ text }
		/>
		<TextLevelMessagesEditor
			setText={ setText }
			text={ text }
		/>
		<TextPaletteNameEditor
			setText={ setText }
			text={ text }
		/>
		<div>
			<h2>Goals</h2>
			{ text.getGoalList().map( ( v: TextGoalEntry, i: number ) => <div key={ i }>
				<label>
					{ v.getTitle() }:
					<input type="text" value={ v.getValue() } onChange={ generateGoalUpdater( v.getKey() ) } />
				</label>
			</div> ) }
		</div>
		<button onClick={ exitMode }>← Back</button>
	</div>;
};

export default TextEditor;
