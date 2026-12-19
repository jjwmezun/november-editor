import { ReactElement, useState } from "react";
import {
	get1stLevelOfCircle,
	getLastLevelOfCircle,
} from '../../../common/circles';
import { circlesPerGame } from "../../../common/constants";
import { Level, TextEntry, Text, TextGeneralKey, TextGoalKey } from "../../../common/types";

interface TextEditorProps {
	exitMode: () => void;
	levels: readonly Level[];
	setText: ( text: Text ) => void;
	text: Text,
}

interface TextLevelMessagesEditorProps {
	levels: readonly Level[];
	setText: ( text: Text ) => void;
	text: Text;
}

interface TextLevelNamesEditorProps {
	levels: readonly Level[];
	setText: ( text: Text ) => void;
	text: Text;
}

const TextLevelMessagesEditor = ( props: TextLevelMessagesEditorProps ) => {
	const { levels, setText, text } = props;

	const [ selectedGame, setSelectedGame ] = useState( 0 );
	const [ selectedCircle, setSelectedCircle ] = useState( 0 );
	const [ selectedLevel, setSelectedLevel ] = useState( 0 );

	const generateLevelMessageUpdater = ( levelIndex: number ) => ( e: React.ChangeEvent<HTMLTextAreaElement> ) => {
		const value = e.target.value.toUpperCase();
		setText( text.updateLevelMessage( levelIndex, value ) );
	};

	const firstLevel = get1stLevelOfCircle( selectedGame, selectedCircle );
	const lastLevel = getLastLevelOfCircle( selectedGame, selectedCircle ) + 1;

	return <div>
		<h2>Level Messages</h2>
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
		<ul>
			{ levels.slice( firstLevel, lastLevel ).map( ( level, i ) => <li key={ i }>
				<button disabled={ selectedLevel === i } onClick={ () => setSelectedLevel( i ) }>
					{ `${ `0123456789ABCDEF`[ i % 16 ] } – ${ selectedCircle } – ` }
				</button>
			</li> ) }
		</ul>
		<div>
			<textarea
				rows={ 8 }
				value={ text.getLevelMessages( firstLevel + selectedLevel ) }
				onChange={ generateLevelMessageUpdater( firstLevel + selectedLevel ) }
			>
			</textarea>
		</div>
	</div>;
};

const TextLevelNamesEditor = ( props: TextLevelNamesEditorProps ) => {
	const { levels, setText, text } = props;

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
			{ levels.slice( firstLevel, lastLevel ).map( ( level, i ) => <li key={ i }>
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

const TextEditor = ( props: TextEditorProps ): ReactElement => {
	const { exitMode, levels, setText, text } = props;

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
			{ text.getGeneralList().map( ( v: TextEntry, i: number ) => <div key={ i }>
				<label>
					{ v.getTitle() }:
					<input type="text" value={ v.getValue() } onChange={ generateGeneralUpdater( v.getKey() ) } />
				</label>
			</div> ) }
		</div>
		<TextLevelNamesEditor
			levels={ levels }
			setText={ setText }
			text={ text }
		/>
		<TextLevelMessagesEditor
			levels={ levels }
			setText={ setText }
			text={ text }
		/>
		<div>
			<h2>Goals</h2>
			{ text.getGoalList().map( ( v: TextEntry, i: number ) => <div key={ i }>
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
