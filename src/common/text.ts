import { levelCount } from "./constants";
import {
	ByteBlock,
	CharacterEntry,
	CharFreq,
	PaletteSystem,
	Text,
	TextGeneralEntry,
	TextGeneralKey,
	TextGoalEntry,
	TextGoalKey,
	TextPalettes,
	TextTrie,
} from "./types";

export const createBlankGeneralTextEntry = ( key: TextGeneralKey, title: string, value: string ): TextGeneralEntry => {
	return Object.freeze( {
		getKey: () => key,
		getTitle: () => title,
		getValue: () => value,
	} );
};

export const createBlankGoalTextEntry = ( key: TextGoalKey, title: string, value: string ): TextGoalEntry => {
	return Object.freeze( {
		getKey: () => key,
		getTitle: () => title,
		getValue: () => value,
	} );
};

const defaultGeneral: Record<TextGeneralKey, string> = {
	success: ``,
	failure: ``,
	startGame: ``,
	exitGame: ``,
};
const defaultGoals: Record<TextGoalKey, string> = {
	general: ``,
	avoidMoney: ``,
	collectMoney: ``,
	doNothing: ``,
	pastRightEdge: ``,
	starving: ``,
	stopOnOff: ``,
	survival: ``,
	timed: ``,
	warp: ``,
	killAll: ``,
};

const generalTitles: Record<TextGeneralKey, string> = Object.freeze( {
	[ TextGeneralKey.success ]: `Success`,
	[ TextGeneralKey.failure ]: `Failure`,
	[ TextGeneralKey.startGame ]: `Start Game`,
	[ TextGeneralKey.exitGame ]: `Exit Game`,
} );

const goalTitles: Record<TextGoalKey, string> = Object.freeze( {
	[ TextGoalKey.general ]: `General`,
	[ TextGoalKey.avoidMoney ]: `Avoid Money`,
	[ TextGoalKey.collectMoney ]: `Collect Money`,
	[ TextGoalKey.doNothing ]: `Do Nothing`,
	[ TextGoalKey.pastRightEdge ]: `Past Right Edge`,
	[ TextGoalKey.starving ]: `Starving`,
	[ TextGoalKey.stopOnOff ]: `Stop On/Off`,
	[ TextGoalKey.survival ]: `Survival`,
	[ TextGoalKey.timed ]: `Timed`,
	[ TextGoalKey.warp ]: `Warp`,
	[ TextGoalKey.killAll ]: `Kill All`,
} );

const defaultLevelNames = Array.from( { length: levelCount } ).map( () => `UNNAMED LEVEL` );
const defaultLevelMessages : string[] = [];

export const createBlankText = ( palettes: PaletteSystem ): Text => {
	const textPalettes: TextPalettes = {
		main: palettes.main.map( () => `GRAYSCALE` ),
		overworld: palettes.overworld.map( () => `GRAYSCALE` ),
	};
	return createText(
		textPalettes,
		defaultGeneral,
		defaultGoals,
		defaultLevelNames,
		defaultLevelMessages,
	);
};

export const createNewCharacter = (
	character: string,
	x: number = 0,
	y: number = 0,
): CharacterEntry => Object.freeze( {
	getCharacter: () => character,
	getX: () => x,
	getY: () => y,
} );

const defaultCharacters: CharacterEntry[] = [
	createNewCharacter( `0`, 0, 0 ),
	createNewCharacter( `1`, 1, 0 ),
	createNewCharacter( `2`, 2, 0 ),
	createNewCharacter( `3`, 3, 0 ),
	createNewCharacter( `4`, 4, 0 ),
	createNewCharacter( `5`, 5, 0 ),
	createNewCharacter( `6`, 6, 0 ),
	createNewCharacter( `7`, 7, 0 ),
	createNewCharacter( `8`, 8, 0 ),
	createNewCharacter( `9`, 9, 0 ),
];

export const addCodesToTrie = ( trie: TextTrie, code: number[] = [] ): TextTrie => {
	trie.code = code;
	if ( Array.isArray( trie.children ) ) {
		trie.children = trie.children.map( ( child: TextTrie, index: number ) => {
			return addCodesToTrie( child, code.concat( index ) );
		} );
	}
	return trie;
};

export const calcCharFrequency = (
	charList: number[],
	chars: readonly CharacterEntry[],
): readonly CharFreq[] => {
	const freqMap: Record<number, number> = {};
	charList.forEach( ( index: number ) => {
		if ( index in freqMap ) {
			freqMap[ index ]++;
		} else {
			freqMap[ index ] = 1;
		}
	} );

	const freq = [];
	for ( const key in freqMap ) {
		const keyIndex = parseInt( key );
		if ( keyIndex >= 0 && keyIndex < chars.length ) {
			freq.push( {
				character: chars[ keyIndex ].getCharacter(),
				count: freqMap[ key ],
				index: keyIndex,
				x: chars[ keyIndex ].getX(),
				y: chars[ keyIndex ].getY(),
			} );
		}
	}
	if ( -1 in freqMap ) {
		freq.push( {
			character: ``,
			count: freqMap[ -1 ],
			index: -1,
			x: 63,
			y: 127,
		} );
	}
	if ( -2 in freqMap ) {
		freq.push( {
			character: `\0`,
			count: freqMap[ -2 ],
			index: -2,
			x: 0,
			y: 0,
		} );
	}

	freq.sort( ( a, b ) => b.count - a.count );

	return Object.freeze( freq );
};

export const createTextTrie = ( charFreq: readonly CharFreq[] ) : TextTrie => {
	// Convert the character frequency list into an array of TextTrie nodes.
	const chars : TextTrie[] = charFreq.map( ( char: CharFreq ) : TextTrie => ( {
		character: char.character,
		children: null,
		code: [],
		frequency: char.count,
		x: char.x,
		y: char.y,
	} ) );

	// While there are mo’ than 2 nodes in the array,
	// pop out the 2 nodes with the lowest frequency
	// & join into a new parent node,
	// which should be pushed back onto the list.
	//
	// The list should then be resorted from highest to lowest frequency.
	while ( chars.length > 2 ) {
		const charA = chars.pop();
		const charB = chars.pop();

		if ( charA === undefined || charB === undefined ) {
			throw new Error( `Unexpected undefined character while creating text trie.` );
		}

		const parent = {
			character: null,
			children: [
				charB,
				charA,
			],
			code: [],
			frequency: charA.frequency + charB.frequency,
			x: 0,
			y: 0,
		};

		chars.push( parent );

		chars.sort( ( a, b ) => b.frequency - a.frequency );
	}

	// When there are only 2 chars left in the array,
	// create a new root node with these 2 chars as children
	// & add codes to the trie recursively.
	const out = Object.freeze( addCodesToTrie( {
		character: null,
		children: chars,
		code: [],
		frequency: chars.reduce( ( acc, char ) => acc + char.frequency, 0 ),
		x: 0,
		y: 0,
	} ) );

	return out;
};

export const getStringChars = ( text: string, chars: readonly CharacterEntry[] ): number[] => {
	// Order chars so longest chars come 1st to make this search greedy.
	const orderedChars = [ ...chars ].sort(
		( a: CharacterEntry, b: CharacterEntry ) => b.getCharacter().length - a.getCharacter().length,
	);

	const result: number[] = [];

	// Loop thru text, checking chars from longest to shortest for 1st match.
	// If there is a match, add the index o’ the character to the result
	// & move the pointer forward by the length o’ the matched character.
	// Otherwise, add -1 to the result & move the pointer forward by 1.
	let i = 0;
	while ( i < text.length ) {
		const t = text.substring( i );
		let matched = false;
		for ( let j = 0; j < orderedChars.length; j++ ) {
			const char = orderedChars[ j ];
			if ( t.startsWith( char.getCharacter() ) ) {
				result.push( chars.indexOf( char ) );
				i += char.getCharacter().length;
				matched = true;
				break;
			}
		}
		if ( ! matched ) {
			const value = t.charCodeAt( 0 ) === `\0`.charCodeAt( 0 ) ? -2 : -1;
			result.push( value );
			i++;
		}
	}

	return result;
};

export const createText = (
	paletteNames: TextPalettes,
	general: Record<TextGeneralKey, string> = defaultGeneral,
	goals: Record<TextGoalKey, string> = defaultGoals,
	levelNames: string[] = defaultLevelNames,
	levelMessages: string[] = defaultLevelMessages,
	characters: CharacterEntry[] = defaultCharacters,
): Text => {
	const generalList = Object.entries( general ).map( ( [ key, value ] ) => {
		return createBlankGeneralTextEntry( key as TextGeneralKey, generalTitles[ key as TextGeneralKey ], value );
	} );
	const goalList = Object.entries( goals ).map( ( [ key, value ] ) => {
		return createBlankGoalTextEntry( key as TextGoalKey, goalTitles[ key as TextGoalKey ], value );
	} );

	return Object.freeze( {
		addBlankCharacter: () => {
			characters.push( createNewCharacter( `` ) );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		addLevelMessage: () => {
			levelMessages.push( `` );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		addPaletteNameMain: () => {
			paletteNames.main.push( `GRAYSCALE` );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		addPaletteNameOverworld: () => {
			paletteNames.overworld.push( `GRAYSCALE` );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		encodeCharacters: () => {
			const bytes : ByteBlock[] = [];

			const allStrings = [
				...paletteNames.main,
				...paletteNames.overworld,
				...Object.values( general ),
				...Object.values( goals ),
				...levelNames,
				...levelMessages,
			];

			const stringChars = getStringChars( allStrings.join( `` ), characters );

			const frequencies = calcCharFrequency( stringChars, characters );

			console.log( frequencies );

			return bytes;
		},
		getCharacter: ( index: number ) => characters[ index ],
		getCharacterList: () => characters,
		getGeneralList: () => generalList,
		getGoalList: () => goalList,
		getLevelName: ( levelIndex: number ) => levelNames[ levelIndex ],
		getLevelMessage: ( index: number ) => levelMessages[ index ],
		getLevelMessagesList: () => levelMessages,
		getPaletteNameMain: ( index: number ) => paletteNames.main[ index ],
		getPaletteNameOverworld: ( index: number ) => paletteNames.overworld[ index ],
		getPaletteNamesMainList: () => paletteNames.main,
		getPaletteNamesOverworldList: () => paletteNames.overworld,
		removeCharacter: ( index: number ) => {
			characters.splice( index, 1 );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		removePaletteNameMain: ( index: number ) => {
			paletteNames.main.splice( index, 1 );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		removePaletteNameOverworld: ( index: number ) => {
			paletteNames.overworld.splice( index, 1 );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		setCharacterX: ( index: number, value: number ) => {
			const c = characters[ index ];
			characters[ index ] = createNewCharacter( c.getCharacter(), value, c.getY() );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		setCharacterY: ( index: number, value: number ) => {
			const c = characters[ index ];
			characters[ index ] = createNewCharacter( c.getCharacter(), c.getX(), value );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		toJSON: () => Object.freeze( {
			general,
			goals,
			levelNames,
			levelMessages,
			paletteNames,
			characters: characters.map( character => ( {
				character: character.getCharacter(),
				x: character.getX(),
				y: character.getY(),
			} ) ),
		} ),
		updateCharacter: ( index: number, value: string ) => {
			characters[ index ] = createNewCharacter( value );
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		updateGeneral: ( key: TextGeneralKey, value: string ) => {
			general[ key ] = value;
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		updateGoal: ( key: TextGoalKey, value: string ) => {
			goals[ key ] = value;
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		updateLevelMessage: ( index: number, value: string ) => {
			levelMessages[ index ] = value;
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		updateLevelName: ( levelIndex: number, value: string ) => {
			levelNames[ levelIndex ] = value;
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		updatePaletteNameMain: ( index: number, value: string ) => {
			paletteNames.main[ index ] = value;
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
		updatePaletteNameOverworld: ( index: number, value: string ) => {
			paletteNames.overworld[ index ] = value;
			return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
		},
	} );
};

export const createTextFromJSON = ( data: Record<string, unknown>, palettes: PaletteSystem ): Text => {
	if ( ! data || typeof data !== `object` ) {
		throw new Error( `Invalid text data` );
	}

	if ( ! ( `paletteNames` in data ) || typeof data.paletteNames !== `object` || data.paletteNames === null ) {
		throw new Error( `Invalid palette names data` );
	}

	if ( ! ( `main` in data.paletteNames ) || ! Array.isArray( data.paletteNames.main ) ) {
		throw new Error( `Invalid main palette names data` );
	}

	if ( ! ( `overworld` in data.paletteNames ) || ! Array.isArray( data.paletteNames.overworld ) ) {
		throw new Error( `Invalid overworld palette names data` );
	}

	if ( ! ( `general` in data ) || typeof data.general !== `object` || data.general === null ) {
		throw new Error( `Invalid general text data` );
	}

	if ( ! ( `goals` in data ) || typeof data.goals !== `object` || data.goals === null ) {
		throw new Error( `Invalid goals text data` );
	}

	if ( ! ( `levelNames` in data ) || ! Array.isArray( data.levelNames ) ) {
		throw new Error( `Invalid level names data` );
	}

	if ( ! ( `levelMessages` in data ) || ! Array.isArray( data.levelMessages ) ) {
		throw new Error( `Invalid level messages data` );
	}

	if ( data.levelNames.length !== levelCount ) {
		throw new Error( `Loaded text data incorrect: level name count doesn’t match level count.` );
	}

	if ( data.paletteNames.main.length !== palettes.main.getLength() ) {
		throw new Error( `Loaded text data incorrect: main palette names count doesn’t match main palette count.` );
	}

	if ( data.paletteNames.overworld.length !== palettes.overworld.getLength() ) {
		throw new Error(
			`Loaded text data incorrect: o’erworld palette names count doesn’t match o’erworld palette count.`,
		);
	}

	if ( ! ( `characters` in data ) || ! Array.isArray( data.characters ) ) {
		throw new Error( `Invalid characters data` );
	}

	const paletteNames = data.paletteNames as TextPalettes;
	const general = data.general as Record<TextGeneralKey, string>;
	const goals = data.goals as Record<TextGoalKey, string>;
	const levelNames = data.levelNames as string[];
	const levelMessages = data.levelMessages as string[];

	const characters = data.characters.map( c => {
		if ( ! ( `character` in c ) || ! ( `x` in c ) || ! ( `y` in c ) ) {
			throw new Error( `Invalid character data` );
		}
		return createNewCharacter( c.character, c.x, c.y );
	} );

	return createText( paletteNames, general, goals, levelNames, levelMessages, characters );
};
