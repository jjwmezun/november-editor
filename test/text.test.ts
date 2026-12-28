import { calcCharFrequency, createNewCharacter, createTextTrie, getStringChars } from '../src/common/text';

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
	expect( allChars ).toEqual( [ 4, -1, 0, -1, 3, -1, 0, -1, 1, -2, -1, -1, 0, 3, 3, -1, -1, 5, 4, -1, 2, -1 ] );

	const expectedFreq = [
		{
			character: ``,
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
		{
			character: `\0`,
			index: -2,
			count: 1,
			x: 0,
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
										character: null,
										children: [
											{
												character: ` `,
												children: null,
												code: [ 0, 0, 0, 0, 0 ],
												frequency: 1,
												x: 4,
												y: 0,
											},
											{
												character: `\0`,
												children: null,
												code: [ 0, 0, 0, 0, 1 ],
												frequency: 1,
												x: 0,
												y: 0,
											},
										],
										code: [ 0, 0, 0, 0 ],
										frequency: 2,
										x: 0,
										y: 0,
									},
									{
										character: null,
										children: [
											{
												character: `E`,
												children: null,
												code: [ 0, 0, 0, 1, 0 ],
												frequency: 1,
												x: 1,
												y: 0,
											},
											{
												character: `EE`,
												children: null,
												code: [ 0, 0, 0, 1, 1 ],
												frequency: 1,
												x: 0,
												y: 1,
											},
										],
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
								character: `G`,
								children: null,
								code: [ 0, 1, 1 ],
								frequency: 2,
								x: 3,
								y: 0,
							},
						],
						code: [ 0, 1 ],
						frequency: 5,
						x: 0,
						y: 0,
					},
				],
				code: [ 0 ],
				frequency: 12,
				x: 0,
				y: 0,
			},
			{
				character: ``,
				children: null,
				code: [ 1 ],
				frequency: 10,
				x: 63,
				y: 127,
			},
		],
		code: [],
		frequency: 22,
		x: 0,
		y: 0,
	};

	const textTrie = createTextTrie( charFreq );
	expect( expectedTextTrie ).toEqual( textTrie );
} );
