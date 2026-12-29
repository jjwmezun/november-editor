import { getTotalBytes } from '../src/common/bytes';
import {
	calcCharFrequency,
	createNewCharacter,
	createFlatTextTrie,
	createTextTrie,
	generateTrieBytes,
	getCharacterFromBits,
	getStringChars,
	getStringFromBits,
} from '../src/common/text';
import { DataType } from '../src/common/types';

test( `Test generating character tries.`, () => {
	const chars = [
		createNewCharacter( `A`, 0, 0 ),
		createNewCharacter( `E`, 1, 0 ),
		createNewCharacter( `EE`, 0, 1 ),
		createNewCharacter( `S`, 2, 0 ),
		createNewCharacter( `G`, 3, 0 ),
		createNewCharacter( ` `, 4, 0 ),
	];

	const names = [
		`GRAYSCALE`,
		`CLASSIC GREEN`,
	];

	const allChars = getStringChars( names.join( `\0` ), chars );
	expect( allChars ).toEqual( [ 4, -1, 0, -1, 3, -1, 0, -1, 1, -2, -1, -1, 0, 3, 3, -1, -1, 5, 4, -1, 2, -1, -2 ] );

	const expectedFreq = [
		{
			character: `�`,
			index: -1,
			count: 10,
			x: 63,
			y: 127,
		},
		{
			character: `A`,
			index: 0,
			count: 3,
			x: 0,
			y: 0,
		},
		{
			character: `S`,
			index: 3,
			count: 3,
			x: 2,
			y: 0,
		},
		{
			character: `G`,
			index: 4,
			count: 2,
			x: 3,
			y: 0,
		},
		{
			character: `\0`,
			index: -2,
			count: 2,
			x: 0,
			y: 0,
		},
		{
			character: `E`,
			index: 1,
			count: 1,
			x: 1,
			y: 0,
		},
		{
			character: `EE`,
			index: 2,
			count: 1,
			x: 0,
			y: 1,
		},
		{
			character: ` `,
			index: 5,
			count: 1,
			x: 4,
			y: 0,
		},
	];

	const charFreq = calcCharFrequency( allChars, chars );
	expect( expectedFreq ).toEqual( charFreq );

	const expectedTextTrie = {
		character: null,
		children: [
			{
				character: null,
				children: [
					{
						character: null,
						children: [
							{
								character: null,
								children: [
									{
										character: `G`,
										children: null,
										code: [ 0, 0, 0, 0 ],
										frequency: 2,
										x: 3,
										y: 0,
									},
									{
										character: `\0`,
										children: null,
										code: [ 0, 0, 0, 1 ],
										frequency: 2,
										x: 0,
										y: 0,
									},
								],
								code: [ 0, 0, 0 ],
								frequency: 4,
								x: 0,
								y: 0,
							},
							{
								character: `A`,
								children: null,
								code: [ 0, 0, 1 ],
								frequency: 3,
								x: 0,
								y: 0,
							},
						],
						code: [ 0, 0 ],
						frequency: 7,
						x: 0,
						y: 0,
					},
					{
						character: null,
						children: [
							{
								character: `S`,
								children: null,
								code: [ 0, 1, 0 ],
								frequency: 3,
								x: 2,
								y: 0,
							},
							{
								character: null,
								children: [
									{
										character: null,
										children: [
											{
												character: `EE`,
												children: null,
												code: [ 0, 1, 1, 0, 0 ],
												frequency: 1,
												x: 0,
												y: 1,
											},
											{
												character: ` `,
												children: null,
												code: [ 0, 1, 1, 0, 1 ],
												frequency: 1,
												x: 4,
												y: 0,
											},
										],
										code: [ 0, 1, 1, 0 ],
										frequency: 2,
										x: 0,
										y: 0,
									},
									{
										character: `E`,
										children: null,
										code: [ 0, 1, 1, 1 ],
										frequency: 1,
										x: 1,
										y: 0,
									},
								],
								code: [ 0, 1, 1 ],
								frequency: 3,
								x: 0,
								y: 0,
							},
						],
						code: [ 0, 1 ],
						frequency: 6,
						x: 0,
						y: 0,
					},
				],
				code: [ 0 ],
				frequency: 13,
				x: 0,
				y: 0,
			},
			{
				character: `�`,
				children: null,
				code: [ 1 ],
				frequency: 10,
				x: 63,
				y: 127,
			},
		],
		code: [],
		frequency: 23,
		x: 0,
		y: 0,
	};

	const textTrie = createTextTrie( charFreq );
	console.log( JSON.stringify( textTrie, null, 2 ) );
	expect( expectedTextTrie ).toEqual( textTrie );

	const flatTrie = createFlatTextTrie( textTrie );
	expect( flatTrie.length ).toEqual( 15 );

	// Test that the 1st entry o’ the flat trie is the root node.
	expect( flatTrie[ 0 ].frequency ).toEqual( 23 );
	expect( flatTrie[ 0 ].code ).toEqual( [] );
	expect( flatTrie[ 0 ].x ).toEqual( 0 );
	expect( flatTrie[ 0 ].y ).toEqual( 0 );

	const trieBytes = generateTrieBytes( flatTrie );

	// Test that length o’ bytes is character offset + flat trie length * 8 ( # o’ bytes per node ).
	expect( getTotalBytes( trieBytes ) ).toEqual( trieBytes[ 0 ].value + flatTrie.length * 8 );

	// Test that the first character after the character offset is the null character for the root node.
	expect( trieBytes[ Math.floor( trieBytes[ 0 ].value / 2 ) ] ).toEqual( { type: DataType.Uint16, value: 0 } );

	// Test that bits get expected characters.
	expect( getCharacterFromBits( trieBytes, [ 0, 0, 1 ] ) ).toEqual( `A` );
	expect( getCharacterFromBits( trieBytes, [ 0, 1, 1, 0, 0 ] ) ).toEqual( `EE` );
	expect( getCharacterFromBits( trieBytes, [ 0, 1, 0 ] ) ).toEqual( `S` );
	expect( getCharacterFromBits( trieBytes, [ 0, 0, 0, 0 ] ) ).toEqual( `G` );
	expect( getCharacterFromBits( trieBytes, [ 0, 1, 1, 0, 1 ] ) ).toEqual( ` ` );
	expect( getCharacterFromBits( trieBytes, [ 1 ] ) ).toEqual( `�` );
	expect( getCharacterFromBits( trieBytes, [ 0, 0, 0, 1 ] ) ).toEqual( `\0` );

	// Test that byte data gets expected string.
	// ( Bytes come from combining bit sequences from each character into bytes ).
	const textData = new Uint8Array( [ 0b01100011, 0b01010001, 0b00000001 ] );
	expect( getStringFromBits( trieBytes, textData ) ).toEqual( `EE SAG` );
} );
