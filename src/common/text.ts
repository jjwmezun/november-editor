import { getBitsFromByte, getTotalBytes } from "./bytes";
import { levelCount } from "./constants";
import {
	ByteBlock,
	CharacterEntry,
	CharFreq,
	DataType,
	PaletteSystem,
	Text,
	TextGeneralEntry,
	TextGeneralKey,
	TextGoalEntry,
	TextGoalKey,
	TextNode,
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

// Recursively scans thru trie & generates list o’ bits based on where node is in the trie.
export const addCodesToTrie = ( trie: TextTrie, code: number[] = [] ): TextTrie => {
	trie.code = code;
	if ( Array.isArray( trie.children ) ) {
		trie.children = trie.children.map( ( child: TextTrie, index: number ) => {
			return addCodesToTrie( child, code.concat( index ) );
		} );
	}
	return trie;
};

// Generates list o’ character entries with their info & frequency counts,
// ordered from most to least frequent.
export const calcCharFrequency = (
	charList: number[],
	chars: readonly CharacterEntry[],
): readonly CharFreq[] => {
	// Generate map with frequencies for each character in charList.
	const freqMap: Record<number, number> = {};
	charList.forEach( ( index: number ) => {
		if ( index in freqMap ) {
			freqMap[ index ]++;
		} else {
			freqMap[ index ] = 1;
		}
	} );

	const freq = [];

	// Add frequency entry for each key in the charList in the freqMap.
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

	// If there are -1 invalid characters in the freqMap,
	// add hardcoded entry for invalid character.
	if ( -1 in freqMap ) {
		freq.push( {
			character: `�`,
			count: freqMap[ -1 ],
			index: -1,
			x: 63,
			y: 127,
		} );
	}

	// Many parts o’ this code won’t work without terminator character,
	// so throw an error if 1 is somehow missing.
	if ( ! ( -2 in freqMap ) ) {
		throw new Error( `Missing terminator character in frequency map.` );
	}

	// Add hardcoded terminator entry for -2.
	freq.push( {
		character: `\0`,
		count: freqMap[ -2 ],
		index: -2,
		x: 0,
		y: 0,
	} );

	// Sort the frequency list from most to least frequent.
	freq.sort( ( a, b ) => b.count - a.count );

	return Object.freeze( freq );
};

// Generates flat array o’ nodes with indices for addressing children
// from hierarchical trie structure.
export const createFlatTextTrie = ( trie: TextTrie ): readonly TextNode[] => {
	// If leaf node without children, just return list with own data.
	if ( trie.children === null ) {
		return [ {
			character: trie.character,
			frequency: trie.frequency,
			code: trie.code,
			x: trie.x,
			y: trie.y,
		} ];
	}

	// Otherwise, return list with own data & data o’ children.
	const flat: TextNode[] = [ {
		character: trie.character,
		frequency: trie.frequency,
		code: trie.code,
		x: trie.x,
		y: trie.y,
	} ];
	for ( const child of trie.children ) {
		flat.push( ...createFlatTextTrie( child ) );
	}
	return flat;
};

// Generates Huffman coding trie from character frequency list,
// with the most frequent nodes closest to the root.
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

// Transforms flat list o’ trie node data in list o’ byte blocks.
export const generateTrieBytes = ( flatTrie: readonly TextNode[] ): readonly ByteBlock[] => {
	// Init list with a placeholder for the character offset.
	const list : ByteBlock[] = [
		{ type: DataType.Uint16, value: 0 },
	];
	const charMap : Record<string, number> = {};

	// For e’ery valid character, add to character list in the trie bytes
	// & add offset to charMap for easy reference later.
	let charOffset = getTotalBytes( list );
	for ( const node of flatTrie ) {
		if ( node.character !== null ) {
			charMap[ node.character ] = charOffset;

			// Loop thru character codes & add to bytes.
			for ( let i = 0; i < node.character.length; i++ ) {
				list.push( { type: DataType.Uint16, value: node.character.charCodeAt( i ) } );
			}

			// Add terminator to bytes.
			list.push( { type: DataType.Uint16, value: 0 } );

			charOffset = getTotalBytes( list );
		}
	}

	// Now that character bytes are done, we can set the character offset at the beginning of the list
	// so we have easy access to the trie.
	list[ 0 ].value = getTotalBytes( list );

	for ( const node of flatTrie ) {
		// Use code to recursively search for node index for children if they exist.
		// If they don’t exist, just use 0.
		let childA = 0;
		let childB = 0;
		if ( node.character === null ) {
			const aTest = [ ...node.code, 0 ];
			const aIndex = flatTrie.findIndex( n => n.code.join( `` ) === aTest.join( `` ) );
			childA = aIndex;
			const bTest = [ ...node.code, 1 ];
			const bIndex = flatTrie.findIndex( n => n.code.join( `` ) === bTest.join( `` ) );
			childB = bIndex;
		}

		// Pull character offset from charMap.
		const characterIndex = node.character === null ? 0 : charMap[ node.character ];
		list.push( { type: DataType.Uint16, value: characterIndex } );

		list.push( { type: DataType.Uint16, value: childA } );
		list.push( { type: DataType.Uint16, value: childB } );
		list.push( { type: DataType.Uint8, value: node.x } );
		list.push( { type: DataType.Uint8, value: node.y } );
	}
	return Object.freeze( list );
};

export const getCharacterFromBits = ( trieBytes: readonly ByteBlock[], bits: number[] ): string => {
	// Jump to start o’ trie data.
	// ( Note: dividing by 2 because value is in bytes, but character list is in Uint16, which is twice as large ).
	const offset = Math.floor( trieBytes[ 0 ].value / 2 );

	// Loop thru bits till we find the character node.
	const index = bits.reduce( ( acc, bit ) => {
		const childA = trieBytes[ offset + acc * 5 + 1 ].value;
		const childB = trieBytes[ offset + acc * 5 + 2 ].value;
		return bit === 0 ? childA : childB;
	}, 0 );

	// Jump to start o’ character from trie node’s character offset,
	// divided by 2, as offset is in bytes & character list here is in Uint16, twice as big.
	let charIndex = Math.floor( trieBytes[ offset + index * 5 ].value / 2 );
	let char = ``;

	// If 1st character is a terminator, then this is specifically the terminator character
	// & we should return that.
	if ( trieBytes[ charIndex ].value === 0 ) {
		return `\0`;
	}

	// From offset, read characters until we hit a null terminator ( value 0 ).
	while ( trieBytes[ charIndex ].value !== 0 ) {
		char += String.fromCharCode( trieBytes[ charIndex++ ].value );
	}

	return char;
};

// Reads & decompresses string from list o’ bytes, ending @ terminator.
//
// Throws an error if the bytes are exhausted before reaching terminator.
export const getStringFromBits = ( trieBytes: readonly ByteBlock[], data: Uint8Array ): string => {
	let chars = ``;

	// Fill bits based on 1st data byte.
	// Reverse so we can pop bits from the end in the correct order.
	let dataIndex = 0;
	let bits = getBitsFromByte( data[ dataIndex++ ] ).reverse();

	// Jump to start o’ trie data.
	// ( Note: dividing by 2 because value is in bytes, but character list is in Uint16, which is twice as large ).
	const offset = Math.floor( trieBytes[ 0 ].value / 2 );

	let done = false;
	while ( ! done ) {
		// Go thru children using bits till we reach leaf node.
		let childIndex = 0;
		let childA = 0;
		let childB = 0;
		let foundNode = false;
		while ( ! foundNode ) {
			childA = trieBytes[ offset + childIndex * 5 + 1 ].value;
			childB = trieBytes[ offset + childIndex * 5 + 2 ].value;
			if ( childA === 0 || childB === 0 ) {
				foundNode = true;
				break;
			}

			// Before using bits, check that we still have bits in list.
			if ( bits.length <= 0 ) {
				// If we have exhausted all data bytes, throw an error.
				if ( dataIndex >= data.length ) {
					console.log( chars );
					throw new Error( `Ran out of bits while traversing trie.` );
				}

				// Refill bits list based on next data byte.
				// Reverse so we can pop bits from the end in the correct order.
				bits = getBitsFromByte( data[ dataIndex++ ] ).reverse();
			}

			childIndex = bits.pop() === 0 ? childA : childB;
		}

		// Jump to start o’ character from trie node’s character offset,
		// divided by 2, as offset is in bytes & character list here is in Uint16, twice as big.
		let charIndex = Math.floor( trieBytes[ offset + childIndex * 5 ].value / 2 );

		// When we reach terminator char, finish.
		if ( trieBytes[ charIndex ].value === 0 ) {
			done = true;
			break;
		} else {
			// From offset, read characters until we hit a null terminator ( value 0 ).
			while ( trieBytes[ charIndex ].value !== 0 ) {
				chars += String.fromCharCode( trieBytes[ charIndex++ ].value );
			}
		}
	}
	return chars;
};

// Greedily splits string into character indices based on the provided character list.
// Returns an array of indices corresponding to the characters in the list.
// If a character is not found, returns -1 for that position.
// If a null terminator is encountered, returns -2 for that position.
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

	// Append null terminator indicator at the end of the result array.
	result.push( -2 );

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
