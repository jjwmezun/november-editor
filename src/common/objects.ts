import { pixelsPerBlock, tilesPerBlock } from "./constants";
import {
	DataType,
	GraphicTile,
	MapObject,
	MapObjectArgs,
	MapObjectType,
	MapObjectTypeGenerator,
	ObjectType,
	OverworldLayerType,
} from "./types";

const createTile = ( options: object ) => {
	return {
		animation: 1,
		srcHeight: 1,
		srcWidth: 1,
		srcx: 0,
		srcy: 0,
		x: 0,
		y: 0,
		flipx: false,
		flipy: false,
		priority: 0.5,
		animationSpeed: 8,
		rotate: 0,
		...options,
	};
};

const blockTypes: readonly MapObjectType[] = Object.freeze( [
	{
		name: `Gem ( 100₧ )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yBlocks(); y < object.bottomBlocks(); ++y ) {
				for ( let x = object.xBlocks(); x < object.rightBlocks(); ++x ) {
					tiles.push( createTile( {
						animation: 5,
						srcx: 1,
						srcy: 0,
						x,
						y,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Gem ( 250₧ )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
					tiles.push( createTile( {
						animation: 5,
						srcx: 20,
						srcy: 1,
						x,
						y,
					} ) );
					tiles.push( createTile( {
						animation: 5,
						srcx: 25,
						srcy: 1,
						x: x + 1,
						y,
					} ) );
					tiles.push( createTile( {
						animation: 5,
						srcx: 30,
						srcy: 1,
						x,
						y: y + 1,
					} ) );
					tiles.push( createTile( {
						animation: 5,
						srcx: 35,
						srcy: 1,
						x: x + 1,
						y: y + 1,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Gem ( 500₧ )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
					tiles.push( createTile( {
						animation: 5,
						srcx: 40,
						srcy: 1,
						x,
						y,
					} ) );
					tiles.push( createTile( {
						animation: 5,
						srcx: 45,
						srcy: 1,
						x: x + 1,
						y,
					} ) );
					tiles.push( createTile( {
						animation: 5,
						srcx: 50,
						srcy: 1,
						x,
						y: y + 1,
					} ) );
					tiles.push( createTile( {
						animation: 5,
						srcx: 55,
						srcy: 1,
						x: x + 1,
						y: y + 1,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Heart`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				animation: 2,
				srcx: 60,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles(),
				animationSpeed: 16,
			} ),
			createTile( {
				animation: 2,
				srcx: 62,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				animationSpeed: 16,
			} ),
			createTile( {
				animation: 2,
				srcx: 0,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				animationSpeed: 16,
			} ),
			createTile( {
				animation: 2,
				srcx: 2,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				animationSpeed: 16,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Keycane`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				animation: 6,
				srcx: 27,
				srcy: 4,
				x: object.xTiles(),
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 6,
				srcx: 33,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 6,
				srcx: 39,
				srcy: 4,
				x: object.xTiles(),
				y: object.yTiles() + 1,
			} ),
			createTile( {
				animation: 6,
				srcx: 45,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Tile Solid Block`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
					tiles.push( createTile( {
						srcx: 14,
						srcy: 0,
						x,
						y,
					} ) );
					tiles.push( createTile( {
						srcx: 15,
						srcy: 0,
						x: x + 1,
						y,
					} ) );
					tiles.push( createTile( {
						srcx: 16,
						srcy: 0,
						x,
						y: y + 1,
					} ) );
					tiles.push( createTile( {
						srcx: 17,
						srcy: 0,
						x: x + 1,
						y: y + 1,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Concrete Block`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			tiles.push( createTile( {
				srcx: 0,
				srcy: 3,
				x: object.xBlocks(),
				y: object.yBlocks(),
			} ) );

			tiles.push( createTile( {
				srcx: 2,
				srcy: 3,
				x: object.rightBlocks() - 1,
				y: object.yBlocks(),
			} ) );

			tiles.push( createTile( {
				srcx: 6,
				srcy: 3,
				x: object.xBlocks(),
				y: object.bottomBlocks() - 1,
			} ) );

			tiles.push( createTile( {
				srcx: 8,
				srcy: 3,
				x: object.rightBlocks() - 1,
				y: object.bottomBlocks() - 1,
			} ) );

			for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; ++x ) {
				tiles.push( createTile( {
					srcx: 1,
					srcy: 3,
					x,
					y: object.yBlocks(),
				} ) );
				tiles.push( createTile( {
					srcx: 7,
					srcy: 3,
					x,
					y: object.bottomBlocks() - 1,
				} ) );
			}

			for ( let y = object.yBlocks() + 1; y < object.bottomBlocks() - 1; ++y ) {
				tiles.push( createTile( {
					srcx: 3,
					srcy: 3,
					x: object.xBlocks(),
					y,
				} ) );
				tiles.push( createTile( {
					srcx: 5,
					srcy: 3,
					x: object.rightBlocks() - 1,
					y,
				} ) );

				for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; ++x ) {
					tiles.push( createTile( {
						srcx: 4,
						srcy: 3,
						x,
						y,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: Math.pow( 2, 16 ) / 2,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: Math.pow( 2, 16 ) / 2,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Ladder`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); ++y ) {
				tiles.push( createTile( {
					srcx: 10,
					srcy: 0,
					x: object.xTiles(),
					y,
				} ) );
				tiles.push( createTile( {
					srcx: 11,
					srcy: 0,
					x: object.xTiles() + 1,
					y,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Ladder Top`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			tiles.push( createTile( {
				srcx: 12,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles(),
			} ) );
			tiles.push( createTile( {
				srcx: 13,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles(),
			} ) );

			for ( let y = object.yTiles() + 1; y < object.bottomTiles(); ++y ) {
				tiles.push( createTile( {
					srcx: 10,
					srcy: 0,
					x: object.xTiles(),
					y,
				} ) );
				tiles.push( createTile( {
					srcx: 11,
					srcy: 0,
					x: object.xTiles() + 1,
					y,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Switch Block ( Starts On )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
					tiles.push( createTile( {
						srcx: 18,
						srcy: 0,
						x,
						y,
					} ) );
					tiles.push( createTile( {
						srcx: 19,
						srcy: 0,
						x: x + 1,
						y,
					} ) );
					tiles.push( createTile( {
						srcx: 20,
						srcy: 0,
						x,
						y: y + 1,
					} ) );
					tiles.push( createTile( {
						srcx: 21,
						srcy: 0,
						x: x + 1,
						y: y + 1,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Switch Block ( Starts Off )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
					tiles.push( createTile( {
						srcx: 22,
						srcy: 0,
						x,
						y,
					} ) );
					tiles.push( createTile( {
						srcx: 23,
						srcy: 0,
						x: x + 1,
						y,
					} ) );
					tiles.push( createTile( {
						srcx: 24,
						srcy: 0,
						x,
						y: y + 1,
					} ) );
					tiles.push( createTile( {
						srcx: 25,
						srcy: 0,
						x: x + 1,
						y: y + 1,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Treasure Chest`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 38,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles(),
				srcWidth: 4,
			} ),
			createTile( {
				srcx: 42,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 4,
			} ),
			createTile( {
				srcx: 46,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 4,
			} ),
			createTile( {
				srcx: 50,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 4,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Crate`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += 4 ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += 4 ) {
					tiles.push( createTile( {
						srcx: 54,
						srcy: 0,
						x,
						y: y,
						srcWidth: 4,
					} ) );
					tiles.push( createTile( {
						srcx: 58,
						srcy: 0,
						x,
						y: y + 1,
						srcWidth: 4,
					} ) );
					tiles.push( createTile( {
						srcx: 4,
						srcy: 2,
						x,
						y: y + 2,
						srcWidth: 4,
					} ) );
					tiles.push( createTile( {
						srcx: 8,
						srcy: 2,
						x,
						y: y + 3,
						srcWidth: 4,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
					step: 2,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
					step: 2,
				},
			},
		],
	},
	{
		name: `Barrel`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += 4 ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x += 4 ) {
					tiles.push( createTile( {
						srcx: 12,
						srcy: 2,
						x,
						y: y,
						srcWidth: 4,
					} ) );
					tiles.push( createTile( {
						srcx: 16,
						srcy: 4,
						x,
						y: y + 1,
						srcWidth: 4,
					} ) );
					tiles.push( createTile( {
						srcx: 20,
						srcy: 4,
						x,
						y: y + 2,
						srcWidth: 4,
					} ) );
					tiles.push( createTile( {
						srcx: 24,
						srcy: 4,
						x,
						y: y + 3,
						srcWidth: 4,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
					step: 2,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
					step: 2,
				},
			},
		],
	},
	{
		name: `Club Card`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				animation: 8,
				srcx: 16,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 24,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 32,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 1,
			} ),
			createTile( {
				animation: 8,
				srcx: 40,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Spade Card`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				animation: 8,
				srcx: 48,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 56,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 0,
				srcy: 3,
				x: object.xTiles(),
				y: object.yTiles() + 1,
			} ),
			createTile( {
				animation: 8,
				srcx: 8,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Diamond Card`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				animation: 8,
				srcx: 16,
				srcy: 3,
				x: object.xTiles(),
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 24,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 32,
				srcy: 3,
				x: object.xTiles(),
				y: object.yTiles() + 1,
			} ),
			createTile( {
				animation: 8,
				srcx: 40,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Heart Card`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				animation: 8,
				srcx: 48,
				srcy: 3,
				x: object.xTiles(),
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 56,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles(),
			} ),
			createTile( {
				animation: 8,
				srcx: 0,
				srcy: 4,
				x: object.xTiles(),
				y: object.yTiles() + 1,
			} ),
			createTile( {
				animation: 8,
				srcx: 8,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Spike ( Top )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
				tiles.push( createTile( {
					srcx: 34,
					srcy: 0,
					x: x,
					y: object.yTiles(),
				} ) );
				tiles.push( createTile( {
					srcx: 35,
					srcy: 0,
					x: x + 1,
					y: object.yTiles(),
				} ) );
				tiles.push( createTile( {
					srcx: 36,
					srcy: 0,
					x,
					y: object.yTiles() + 1,
				} ) );
				tiles.push( createTile( {
					srcx: 37,
					srcy: 0,
					x: x + 1,
					y: object.yTiles() + 1,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Spike ( Bottom )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let x = object.xTiles(); x < object.rightTiles(); x += tilesPerBlock ) {
				tiles.push( createTile( {
					srcx: 36,
					srcy: 0,
					x: x,
					y: object.yTiles(),
					flipy: true,
				} ) );
				tiles.push( createTile( {
					srcx: 37,
					srcy: 0,
					x: x + 1,
					y: object.yTiles(),
					flipy: true,
				} ) );
				tiles.push( createTile( {
					srcx: 34,
					srcy: 0,
					x,
					y: object.yTiles() + 1,
					flipy: true,
				} ) );
				tiles.push( createTile( {
					srcx: 35,
					srcy: 0,
					x: x + 1,
					y: object.yTiles() + 1,
					flipy: true,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Spike ( Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				tiles.push( createTile( {
					srcx: 36,
					srcy: 0,
					x: object.xTiles(),
					y: y,
					rotate: 90,
				} ) );
				tiles.push( createTile( {
					srcx: 34,
					srcy: 0,
					x: object.xTiles() + 1,
					y: y,
					rotate: 90,
				} ) );
				tiles.push( createTile( {
					srcx: 37,
					srcy: 0,
					x: object.xTiles(),
					y: y + 1,
					rotate: 90,
				} ) );
				tiles.push( createTile( {
					srcx: 35,
					srcy: 0,
					x: object.xTiles() + 1,
					y: y + 1,
					rotate: 90,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Spike ( Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); y += tilesPerBlock ) {
				tiles.push( createTile( {
					srcx: 35,
					srcy: 0,
					x: object.xTiles(),
					y: y,
					rotate: -90,
				} ) );
				tiles.push( createTile( {
					srcx: 37,
					srcy: 0,
					x: object.xTiles() + 1,
					y: y,
					rotate: -90,
				} ) );
				tiles.push( createTile( {
					srcx: 34,
					srcy: 0,
					x: object.xTiles(),
					y: y + 1,
					rotate: -90,
				} ) );
				tiles.push( createTile( {
					srcx: 36,
					srcy: 0,
					x: object.xTiles() + 1,
					y: y + 1,
					rotate: -90,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Ground`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const list: GraphicTile[] = [];

			// Generate tiles for sidewalk top.
			for ( let x = object.xBlocks(); x < object.rightBlocks(); ++x ) {
				list.push( createTile( {
					x,
					y: object.yBlocks(),
					srcx: 32,
					srcy: 0,
				} ) );
			}

			// Render dirt center.
			for ( let y = object.yBlocks() + 1; y < object.bottomBlocks(); ++y ) {
				for ( let x = object.xBlocks(); x < object.rightBlocks(); ++x ) {
					list.push( createTile( {
						x,
						y,
						srcx: 32,
						srcy: 1,
					} ) );
				}
			}

			return list;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint16, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Fire Hydrant`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: 1,
					height: 1,
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];
			tiles.push( createTile( {
				srcx: 13,
				x: object.xTiles(),
				y: object.yTiles(),
				srcWidth: 2,
			} ) );
			tiles.push( createTile( {
				srcx: 15,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 2,
			} ) );
			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Building`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 6,
			height: 3,
			door: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const ystart = object.yTiles();
			const xstart = object.xTiles();
			const yend = object.bottomTiles() - 1;
			const xend = object.rightTiles() - 1;

			const tiles: GraphicTile[] = [];

			// Render top-left corner.
			tiles.push( createTile( {
				srcx: 22,
				x: xstart,
				y: ystart,
			} ) );

			// Render top-right corner.
			tiles.push( createTile( {
				srcx: 23,
				x: xend,
				y: ystart,
			} ) );

			// Render bottom-left corner.
			tiles.push( createTile( {
				srcx: 24,
				x: xstart,
				y: yend,
			} ) );

			// Render bottom-right corner.
			tiles.push( createTile( {
				srcx: 25,
				x: xend,
				y: yend,
			} ) );

			// Render top & bottom tiles.
			for ( let x = xstart + 1; x < xend; x++ ) {
				tiles.push( createTile( {
					srcx: 18,
					x: x,
					y: ystart,
				} ) );
				tiles.push( createTile( {
					srcx: 19,
					x: x,
					y: yend,
				} ) );
			}

			// Render left & right tiles.
			for ( let y = ystart + 1; y < yend; y++ ) {
				tiles.push( createTile( {
					srcx: 20,
					x: xstart,
					y: y,
				} ) );
				tiles.push( createTile( {
					srcx: 21,
					x: xend,
					y: y,
				} ) );
			}

			// Render center tiles.
			for ( let y = ystart + 1; y < yend; y++ ) {
				for ( let x = xstart + 1; x < xend; x++ ) {
					tiles.push( createTile( {
						srcx: 17,
						x: x,
						y: y,
					} ) );
				}
			}

			// Render door.
			for ( let i = 3; i >= 0; i-- ) {
				tiles.push( createTile( {
					srcx: 47 - i * 2,
					x: xstart + object.getProp( `door` ) * 2,
					y: yend - i,
					srcWidth: 2,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
			{ type: DataType.Uint8, key: `door` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				extraUpdate: ( object, v ) => {
					const door = object.getProp( `door` );
					if ( door >= v - 1 ) {
						return { door: v - 2 };
					}
					return {};
				},
				atts: {
					min: 3,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 3,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Door`,
				key: `door`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: ( object: MapObject ) => object.widthBlocks() - 2,
				},
			},
		],
	},
	{
		name: `Fence`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			// Render top row.
			for ( let x = 0; x < object.widthBlocks(); x++ ) {
				tiles.push( createTile( {
					srcx: x % 3 === 0 ? 4 : 6,
					x: object.xTiles() + x * 2,
					y: object.yTiles(),
					srcWidth: tilesPerBlock,
				} ) );
			}
			for ( let y = 1; y < object.heightTiles(); y++ ) {
				for ( let x = 0; x < object.widthBlocks(); x += 3 ) {
					// Render leftmost column.
					tiles.push( createTile( {
						srcx: y === 1 ? 8 : ( y === 2 ? 11 : 12 ),
						x: object.xTiles() + x * 2,
						y: object.yTiles() + y,
					} ) );

					// Render center.
					tiles.push( createTile( {
						srcx: 9,
						x: object.xTiles() + x * 2 + 1,
						y: object.yTiles() + y,
						srcWidth: 2,
					} ) );
					for ( let i = 3; i < 6; i++ ) {
						tiles.push( createTile( {
							srcx: 10,
							x: object.xTiles() + x * 2 + i,
							y: object.yTiles() + y,
						} ) );
					}
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint16, key: `width` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 4,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground ( Horizontal )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let x = 0; x < object.widthBlocks(); ++x ) {
				tiles.push( createTile( {
					srcx: x % 2 === 0 ? 3 : 4,
					srcy: 4,
					x: object.xBlocks() + x,
					y: object.yBlocks(),
					srcWidth: 1,
					srcHeight: 2,
				} ) );
				tiles.push( createTile( {
					srcx: x % 2 === 0 ? 5 : 6,
					srcy: 8,
					x: object.xBlocks() + x,
					y: object.yBlocks() + 1,
					srcWidth: 1,
					srcHeight: 1,
					priority: 0.25,
				} ) );
				tiles.push( createTile( {
					srcx: x % 2 === 0 ? 3 : 4,
					srcy: 6,
					x: object.xBlocks() + x,
					y: object.yBlocks() + 2,
					srcWidth: 1,
					srcHeight: 2,
					priority: 0.25,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground ( Vertical )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = 0; y < object.heightTiles(); ++y ) {
				let srcyadd = ( y + 1 ) % 4;
				tiles.push( createTile( {
					srcx: 13,
					srcy: 1 + srcyadd,
					x: object.xTiles() + 1,
					y: object.yTiles() + y,
					srcWidth: 1,
					srcHeight: 1,
				} ) );
				srcyadd = ( y + 2 ) % 4;
				tiles.push( createTile( {
					srcx: 14,
					srcy: 2 + srcyadd,
					x: object.xTiles() + 2,
					y: object.yTiles() + y,
					srcWidth: 1,
					srcHeight: 1,
				} ) );
				srcyadd = ( y + 3 ) % 4;
				tiles.push( createTile( {
					srcx: 15,
					srcy: 3 + srcyadd,
					x: object.xTiles() + 3,
					y: object.yTiles() + y,
					srcWidth: 1,
					srcHeight: 1,
				} ) );
				srcyadd = y % 2;
				const srcxadd = Math.floor( y / 2 ) % 2;
				tiles.push( createTile( {
					srcx: 16 + ( 2 * srcxadd ),
					srcy: 3 + srcyadd,
					x: object.xTiles() + 4,
					y: object.yTiles() + y,
					srcWidth: 2,
					srcHeight: 1,
				} ) );
				srcyadd = y % 4;
				tiles.push( createTile( {
					srcx: 20,
					srcy: 2 + srcyadd,
					x: object.xTiles() + 6,
					y: object.yTiles() + y,
					srcWidth: 1,
					srcHeight: 1,
					priority: 0.25,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Corner ( Top Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles() + 4,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 21,
				srcy: 0,
				x: object.xTiles() + 5,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 21,
				srcy: 1,
				x: object.xTiles() + 5,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 22,
				srcy: 1,
				x: object.xTiles() + 6,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 4,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 4,
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 22,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 4,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 18,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 21,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 2,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Corner ( Top Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 13,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 5,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles() + 4,
				y: object.yTiles() + 1,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 1,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 7,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 4,
				y: object.yTiles() + 3,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 4,
				srcWidth: 5,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 0,
				x: object.xTiles() + 6,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 17,
				srcy: 5,
				x: object.xTiles() + 7,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 5,
				x: object.xTiles() + 6,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Corner ( Bottom Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles() + 5,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 19,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 5,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 20,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles(),
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 4,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 1,
				x: object.xTiles() + 6,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 2,
				x: object.xTiles() + 7,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 0,
				x: object.xTiles() + 7,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Corner ( Bottom Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 0,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 0,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 4,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 2,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 4,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 12,
				srcy: 4,
				x: object.xTiles() + 6,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 18,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 4,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 12,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Join ( Horizontal Top )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 0,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 0,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 4,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 4,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 18,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 4,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 12,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 1,
				x: object.xTiles() + 6,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 2,
				x: object.xTiles() + 7,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 0,
				x: object.xTiles() + 7,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Join ( Horizontal Bottom )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles() + 6,
				y: object.yTiles() + 1,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 7,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 4,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 4,
				y: object.yTiles() + 3,
				srcWidth: 4,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 18,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 21,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 0,
				x: object.xTiles() + 6,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 17,
				srcy: 5,
				x: object.xTiles() + 7,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 5,
				x: object.xTiles() + 6,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Join ( Vertical Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 0,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 0,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 4,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 4,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 18,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 4,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 12,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 21,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 2,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Join ( Vertical Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles() + 5,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles(),
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 1,
				x: object.xTiles() + 6,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 2,
				x: object.xTiles() + 7,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 0,
				x: object.xTiles() + 7,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 0,
				x: object.xTiles() + 6,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 17,
				srcy: 5,
				x: object.xTiles() + 7,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 5,
				x: object.xTiles() + 6,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground End ( Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 13,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 1,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 4,
				srcWidth: 5,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles() + 5,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 19,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 5,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 20,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground End ( Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles() + 0,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 21,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 21,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 22,
				srcy: 1,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 22,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 2,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 12,
				srcy: 4,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground End ( Top )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 13,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 1,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 22,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 0,
				x: object.xTiles() + 4,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 21,
				srcy: 0,
				x: object.xTiles() + 5,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 21,
				srcy: 1,
				x: object.xTiles() + 5,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 22,
				srcy: 1,
				x: object.xTiles() + 6,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 4,
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground End ( Bottom )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 19,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 20,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles(),
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 12,
				srcy: 4,
				x: object.xTiles() + 6,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Attic Ground Join ( + )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 4,
			height: 4,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 14,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 15,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 0,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 2,
				x: object.xTiles(),
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 16,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 4,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 12,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 11,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 5,
				x: object.xTiles(),
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 16,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 21,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 13,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 14,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles(),
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 16,
				srcy: 3,
				x: object.xTiles() + 6,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 20,
				srcy: 2,
				x: object.xTiles() + 6,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 1,
				x: object.xTiles() + 6,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 19,
				srcy: 2,
				x: object.xTiles() + 7,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 15,
				srcy: 0,
				x: object.xTiles() + 7,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 6,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 18,
				srcy: 0,
				x: object.xTiles() + 6,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 17,
				srcy: 5,
				x: object.xTiles() + 7,
				y: object.yTiles() + 6,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
			createTile( {
				srcx: 20,
				srcy: 5,
				x: object.xTiles() + 6,
				y: object.yTiles() + 7,
				srcWidth: 1,
				srcHeight: 1,
				priority: 0.25,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
		],
	},
	{
		name: `Wire`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];
			tiles.push( createTile( {
				srcx: 23,
				srcy: 5,
				x: object.xTiles(),
				y: object.bottomTiles() - 4,
				srcWidth: 4,
				srcHeight: 4,
			} ) );

			for ( let y = 0; y < object.heightTiles() - 4; ++y ) {
				const yRel = 5 - ( y % 6 );
				const yPosition = object.bottomTiles() - 4 - y;

				switch ( yRel ) {
					case ( 0 ):
						tiles.push( createTile( {
							srcx: 23,
							srcy: 4,
							x: object.xTiles(),
							y: yPosition,
							srcWidth: 3,
							srcHeight: 1,
						} ) );
						tiles.push( createTile( {
							srcx: 26,
							srcy: 0,
							x: object.xTiles() + 3,
							y: yPosition,
							srcWidth: 1,
							srcHeight: 1,
						} ) );
					break;
					case ( 1 ):
						tiles.push( createTile( {
							srcx: 23,
							srcy: 1,
							x: object.xTiles(),
							y: yPosition,
							srcWidth: 4,
							srcHeight: 1,
						} ) );
					break;
					case ( 2 ):
						tiles.push( createTile( {
							srcx: 23,
							srcy: 2,
							x: object.xTiles(),
							y: yPosition,
							srcWidth: 4,
							srcHeight: 1,
						} ) );
					break;
					case ( 3 ):
						tiles.push( createTile( {
							srcx: 23,
							srcy: 3,
							x: object.xTiles(),
							y: yPosition,
							srcWidth: 2,
							srcHeight: 1,
						} ) );
						tiles.push( createTile( {
							srcx: 25,
							srcy: 4,
							x: object.xTiles() + 2,
							y: yPosition,
							srcWidth: 1,
							srcHeight: 1,
						} ) );
						tiles.push( createTile( {
							srcx: 26,
							srcy: 3,
							x: object.xTiles() + 3,
							y: yPosition,
							srcWidth: 1,
							srcHeight: 1,
						} ) );
					break;
					case ( 4 ):
					case ( 5 ):
						tiles.push( createTile( {
							srcx: 23,
							srcy: 4,
							x: object.xTiles(),
							y: yPosition,
							srcWidth: 4,
							srcHeight: 1,
						} ) );
					break;
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -( Math.pow( 2, 16 ) / 2 ) + 1,
					max: ( Math.pow( 2, 16 ) / 2 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe ( Horizontal )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let x = object.xTiles(); x < object.rightTiles(); ++x ) {
				tiles.push( createTile( {
					srcx: 0,
					srcy: 0,
					x,
					y: object.yTiles() + 1,
					srcWidth: 1,
					srcHeight: 4,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe ( Vertical )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 3,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yTiles(); y < object.bottomTiles(); ++y ) {
				tiles.push( createTile( {
					srcx: 5,
					srcy: 4,
					x: object.xTiles() + 1,
					y,
					srcWidth: 4,
					srcHeight: 1,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe Corner ( Top Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 3,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 5,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 4,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 5,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 4,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 5,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 6,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 7,
				srcy: 1,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 8,
				srcy: 3,
				x: object.xTiles() + 4,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe Corner ( Top Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 3,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 0,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 2,
				srcHeight: 2,
				flipx: true,
			} ),
			createTile( {
				srcx: 11,
				srcy: 2,
				x: object.xTiles() + 3,
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 7,
				srcy: 1,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
				flipx: true,
			} ),
			createTile( {
				srcx: 10,
				srcy: 2,
				x: object.xTiles() + 2,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 9,
				srcy: 3,
				x: object.xTiles() + 1,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 5,
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 7,
				srcy: 4,
				x: object.xTiles() + 3,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe Corner ( Bottom Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 3,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 0,
				srcy: 1,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 5,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 5,
				srcy: 7,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 7,
				srcy: 6,
				x: object.xTiles() + 3,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 0,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 8,
				srcy: 5,
				x: object.xTiles() + 4,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe Corner ( Bottom Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 3,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 4,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 6,
				srcy: 4,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 8,
				srcy: 4,
				x: object.xTiles() + 4,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 4,
			} ),
			createTile( {
				srcx: 0,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 0,
				srcy: 3,
				x: object.xTiles() + 2,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 9,
				srcy: 5,
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 10,
				srcy: 6,
				x: object.xTiles() + 2,
				y: object.yTiles() + 2,
				srcWidth: 2,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 12,
				srcy: 7,
				x: object.xTiles() + 4,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 8,
				x: object.xTiles() + 3,
				y: object.yTiles() + 4,
				srcWidth: 2,
				srcHeight: 1,
				flipx: true,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe Corner Ring ( Horizontal )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 1,
				srcy: 0,
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 2,
				srcy: 1,
				x: object.xTiles() + 1,
				y: object.yTiles() + 2,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 2,
				srcy: 2,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 1,
				srcy: 3,
				x: object.xTiles(),
				y: object.yTiles() + 4,
				srcWidth: 3,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 0,
				srcy: 1,
				x: object.xTiles(),
				y: object.yTiles() + 2,
				srcWidth: 1,
				srcHeight: 2,
			} ),
			createTile( {
				srcx: 0,
				srcy: 0,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 0,
				srcy: 3,
				x: object.xTiles() + 3,
				y: object.yTiles() + 4,
				srcWidth: 1,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Pipe Corner Ring ( Vertical )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 3,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				srcx: 0,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 1,
				srcy: 5,
				x: object.xTiles() + 2,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 2,
				srcy: 5,
				x: object.xTiles() + 3,
				y: object.yTiles() + 1,
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 3,
				srcy: 4,
				x: object.xTiles() + 4,
				y: object.yTiles(),
				srcWidth: 1,
				srcHeight: 3,
			} ),
			createTile( {
				srcx: 6,
				srcy: 4,
				x: object.xTiles() + 2,
				y: object.yTiles(),
				srcWidth: 2,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 5,
				srcy: 4,
				x: object.xTiles() + 1,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
			createTile( {
				srcx: 8,
				srcy: 4,
				x: object.xTiles() + 4,
				y: object.yTiles() + 3,
				srcWidth: 1,
				srcHeight: 1,
			} ),
		],
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Forest Ground`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 3,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			tiles.push( createTile( {
				srcx: 16,
				srcy: 4,
				x: object.xBlocks(),
				y: object.yBlocks(),
				srcWidth: 1,
				srcHeight: 2,
			} ) );

			tiles.push( createTile( {
				srcx: 18,
				srcy: 4,
				x: object.rightBlocks() - 1,
				y: object.yBlocks(),
				srcWidth: 1,
				srcHeight: 2,
			} ) );

			tiles.push( createTile( {
				srcx: 16,
				srcy: 7,
				x: object.xBlocks(),
				y: object.bottomBlocks() - 1,
				srcWidth: 1,
				srcHeight: 1,
			} ) );

			tiles.push( createTile( {
				srcx: 18,
				srcy: 7,
				x: object.rightBlocks() - 1,
				y: object.bottomBlocks() - 1,
				srcWidth: 1,
				srcHeight: 1,
			} ) );

			for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; x++ ) {
				tiles.push( createTile( {
					srcx: 17,
					srcy: 4,
					x: x,
					y: object.yBlocks(),
					srcWidth: 1,
					srcHeight: 2,
				} ) );

				tiles.push( createTile( {
					srcx: 17,
					srcy: 7,
					x: x,
					y: object.bottomBlocks() - 1,
					srcWidth: 1,
					srcHeight: 1,
				} ) );
			}

			for ( let y = object.yBlocks() + 2; y < object.bottomBlocks() - 1; y++ ) {
				tiles.push( createTile( {
					srcx: 16,
					srcy: 6,
					x: object.xBlocks(),
					y: y,
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				tiles.push( createTile( {
					srcx: 18,
					srcy: 6,
					x: object.rightBlocks() - 1,
					y: y,
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; x++ ) {
					tiles.push( createTile( {
						srcx: 17,
						srcy: 6,
						x: x,
						y: y,
						srcWidth: 1,
						srcHeight: 2,
					} ) );
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -Math.pow( 2, 8 ),
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -Math.pow( 2, 8 ),
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 3,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Tree Stump`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			if ( object.heightBlocks() === 1 ) {
				tiles.push( createTile( {
					srcx: 16,
					srcy: 8,
					x: object.xBlocks(),
					y: object.yBlocks(),
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; x++ ) {
					tiles.push( createTile( {
						srcx: 17,
						srcy: 8,
						x: x,
						y: object.yBlocks(),
						srcWidth: 1,
						srcHeight: 1,
					} ) );
				}

				tiles.push( createTile( {
					srcx: 18,
					srcy: 8,
					x: object.rightBlocks() - 1,
					y: object.yBlocks(),
					srcWidth: 1,
					srcHeight: 1,
				} ) );
			} else {
				tiles.push( createTile( {
					srcx: 16,
					srcy: 11,
					x: object.xBlocks(),
					y: object.yBlocks(),
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				tiles.push( createTile( {
					srcx: 18,
					srcy: 11,
					x: object.rightBlocks() - 1,
					y: object.yBlocks(),
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				tiles.push( createTile( {
					srcx: 16,
					srcy: 13,
					x: object.xBlocks(),
					y: object.bottomBlocks() - 1,
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				tiles.push( createTile( {
					srcx: 18,
					srcy: 13,
					x: object.rightBlocks() - 1,
					y: object.bottomBlocks() - 1,
					srcWidth: 1,
					srcHeight: 1,
				} ) );

				for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; x++ ) {
					tiles.push( createTile( {
						srcx: 17,
						srcy: 11,
						x: x,
						y: object.yBlocks(),
						srcWidth: 1,
						srcHeight: 2,
					} ) );

					tiles.push( createTile( {
						srcx: 17,
						srcy: 13,
						x: x,
						y: object.bottomBlocks() - 1,
						srcWidth: 1,
						srcHeight: 1,
					} ) );
				}

				for ( let y = object.yBlocks() + 1; y < object.bottomBlocks() - 1; y++ ) {
					tiles.push( createTile( {
						srcx: 16,
						srcy: 12,
						x: object.xBlocks(),
						y: y,
						srcWidth: 1,
						srcHeight: 1,
					} ) );

					tiles.push( createTile( {
						srcx: 18,
						srcy: 12,
						x: object.rightBlocks() - 1,
						y: y,
						srcWidth: 1,
						srcHeight: 1,
					} ) );

					for ( let x = object.xBlocks() + 1; x < object.rightBlocks() - 1; x++ ) {
						tiles.push( createTile( {
							srcx: 17,
							srcy: 12,
							x: x,
							y: y,
							srcWidth: 1,
							srcHeight: 1,
						} ) );
					}
				}
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Int16, key: `x` },
			{ type: DataType.Int16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -Math.pow( 2, 8 ),
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: -Math.pow( 2, 8 ),
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 2,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Pumpkin`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xBlocks(),
				y: object.yBlocks(),
				srcWidth: 1,
				srcHeight: 1,
				srcx: 23,
				srcy: 4,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Tree Trunk`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => {
			const tiles: GraphicTile[] = [];

			for ( let y = object.yBlocks(); y < object.bottomBlocks(); y++ ) {
				tiles.push( createTile( {
					srcx: 22,
					srcy: 5,
					x: object.xBlocks(),
					y,
					srcWidth: 1,
					srcHeight: 1,
					priority: 0.25,
				} ) );
			}

			return tiles;
		},
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Short Tree Bough ( Left )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xBlocks(),
				y: object.yBlocks(),
				srcWidth: 2,
				srcHeight: 1,
				srcx: 22,
				srcy: 6,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Short Tree Bough ( Right )`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 2,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xBlocks(),
				y: object.yBlocks(),
				srcWidth: 1,
				srcHeight: 1,
				srcx: 23,
				srcy: 6,
				flipx: true,
			} ),
			createTile( {
				x: object.xBlocks() + 1,
				y: object.yBlocks(),
				srcWidth: 1,
				srcHeight: 1,
				srcx: 22,
				srcy: 6,
				flipx: true,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
] );

const spriteTypes: readonly MapObjectType[] = Object.freeze( [
	{
		name: `Player`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 2,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xBlocks(),
				y: object.yBlocks(),
				srcWidth: 1,
				srcHeight: 2,
				flipx: true,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Bad Apple`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
			direction: 0,
		} ),
		generateHighlight: ( object: MapObject ) => {
			return [
				{
					x: object.xBlocks(),
					y: object.yBlocks(),
					width: object.widthBlocks(),
					height: object.heightBlocks(),
				},
			];
		},
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xTiles(),
				y: object.yTiles(),
				srcWidth: tilesPerBlock,
				srcHeight: tilesPerBlock,
				srcy: 4,
				flipx: object.getProp( `direction` ) === 1,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `direction` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Direction`,
				key: `direction`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: 1,
				},
			},
		],
	},
] );

const owTileTypes: readonly MapObjectType[] = Object.freeze( [
	{
		name: `Grass`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => [
			{
				x: object.xBlocks(),
				y: object.yBlocks(),
				width: object.widthBlocks(),
				height: object.heightBlocks(),
			},
		],
		generateTiles: ( object: MapObject ) => {
			const list: GraphicTile[] = [];
			for ( let y = object.yTiles(); y < object.bottomTiles(); y++ ) {
				for ( let x = object.xTiles(); x < object.rightTiles(); x++ ) {
					list.push( createTile( {
						x,
						y,
						srcx: 1,
					} ) );
				}
			}
			return list;
		},
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Grass Top`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => [
			{
				x: object.xBlocks(),
				y: object.yBlocks(),
				width: object.widthBlocks(),
				height: object.heightBlocks(),
			},
		],
		generateTiles: ( object: MapObject, currentTiles: GraphicTile[] ) => {
			const list: GraphicTile[] = [];
			let topLeftSet = false;
			currentTiles.forEach( ( tile: GraphicTile ) => {
				const { x, y } = tile;
				if ( y === object.yTiles() && x === object.xTiles() ) {
					tile.x = object.xTiles();
					tile.y = object.yTiles();
					tile.srcx = 2;
					topLeftSet = true;
				}
			} );
			if ( !topLeftSet ) {
				list.push( createTile( {
					x: object.xTiles(),
					y: object.yTiles(),
					srcx: 4,
				} ) );
				list.push( createTile( {
					x: object.xTiles(),
					y: object.yTiles() + 1,
					srcx: 1,
				} ) );
			}
			list.push( createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcx: 3,
			} ) );
			list.push( createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcx: 1,
			} ) );
			for ( let x = object.xTiles() + tilesPerBlock; x < object.rightTiles(); x += tilesPerBlock ) {
				list.push( createTile( {
					x,
					y: object.yTiles(),
					srcx: 4,
				} ) );
				list.push( createTile( {
					x: x + 1,
					y: object.yTiles(),
					srcx: 3,
				} ) );
				list.push( createTile( {
					x,
					y: object.yTiles() + 1,
					srcx: 1,
				} ) );
				list.push( createTile( {
					x: x + 1,
					y: object.yTiles() + 1,
					srcx: 1,
				} ) );
			}
			return list;
		},
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `width` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Width`,
				key: `width`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Grass Left`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			width: 1,
			height: 1,
		} ),
		generateHighlight: ( object: MapObject ) => [
			{
				x: object.xBlocks(),
				y: object.yBlocks(),
				width: object.widthBlocks(),
				height: object.heightBlocks(),
			},
		],
		generateTiles: ( object: MapObject, currentTiles: GraphicTile[] ) => {
			const list: GraphicTile[] = [];
			let topLeftSet = false;
			currentTiles.forEach( ( tile: GraphicTile ) => {
				const { x, y } = tile;
				if ( y === object.yTiles() && x === object.xTiles() ) {
					tile.x = object.xTiles();
					tile.y = object.yTiles();
					tile.srcx = 2;
					topLeftSet = true;
				}
			} );
			if ( !topLeftSet ) {
				list.push( createTile( {
					x: object.xTiles(),
					y: object.yTiles(),
					srcx: 8,
				} ) );
				list.push( createTile( {
					x: object.xTiles() + 1,
					y: object.yTiles(),
					srcx: 1,
				} ) );
			}
			list.push( createTile( {
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcx: 6,
			} ) );
			list.push( createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcx: 1,
			} ) );
			for ( let y = object.yTiles() + tilesPerBlock; y < object.bottomTiles(); y += tilesPerBlock ) {
				list.push( createTile( {
					x: object.xTiles(),
					y,
					srcx: 8,
				} ) );
				list.push( createTile( {
					x: object.xTiles(),
					y: y + 1,
					srcx: 6,
				} ) );
				list.push( createTile( {
					x: object.xTiles() + 1,
					y,
					srcx: 1,
				} ) );
				list.push( createTile( {
					x: object.xTiles() + 1,
					y: y + 1,
					srcx: 1,
				} ) );
			}
			return list;
		},
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `height` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Height`,
				key: `height`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 1,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
] );

const owSpriteTypes: readonly MapObjectType[] = Object.freeze( [
	{
		name: `Player`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
		} ),
		generateHighlight: ( object: MapObject ) => [
			{
				x: object.xBlocks(),
				y: object.yBlocks(),
				width: 1,
				height: 1,
			},
		],
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xTiles(),
				y: object.yTiles(),
				srcx: 0,
				srcy: 2,
				w: 1,
				h: 1,
			} ),
			createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcx: 1,
				srcy: 2,
				w: 1,
				h: 1,
			} ),
			createTile( {
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcx: 2,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 3,
			} ),
			createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcx: 4,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 3,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
	{
		name: `Level Tile`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			level: 0,
		} ),
		generateHighlight: ( object: MapObject ) => [
			{
				x: object.xBlocks(),
				y: object.yBlocks(),
				width: 1,
				height: 1,
			},
		],
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xTiles(),
				y: object.yTiles(),
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
			} ),
			createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
				flipx: true,
			} ),
			createTile( {
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
				flipy: true,
			} ),
			createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
				flipx: true,
				flipy: true,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `level` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Level`,
				key: `level`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
		],
	},
	{
		name: `Warp`,
		create: ( id, x, y ) => ( {
			id: id,
			x: x,
			y: y,
			map: 0,
			warpx: 0,
			warpy: 0,
		} ),
		generateHighlight: ( object: MapObject ) => [
			{
				x: object.xBlocks(),
				y: object.yBlocks(),
				width: 1,
				height: 1,
			},
		],
		generateTiles: ( object: MapObject ) => [
			createTile( {
				x: object.xTiles(),
				y: object.yTiles(),
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
			} ),
			createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles(),
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
				flipx: true,
			} ),
			createTile( {
				x: object.xTiles(),
				y: object.yTiles() + 1,
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
				flipy: true,
			} ),
			createTile( {
				x: object.xTiles() + 1,
				y: object.yTiles() + 1,
				srcx: 6,
				srcy: 2,
				w: 1,
				h: 1,
				animation: 9,
				flipx: true,
				flipy: true,
			} ),
		],
		exportData: [
			{ type: DataType.Uint16, key: `id` },
			{ type: DataType.Uint16, key: `x` },
			{ type: DataType.Uint16, key: `y` },
			{ type: DataType.Uint8, key: `map` },
			{ type: DataType.Uint16, key: `warpx` },
			{ type: DataType.Uint16, key: `warpy` },
		],
		options: [
			{
				title: `X`,
				key: `x`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Y`,
				key: `y`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Map`,
				key: `map`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 8 ) - 1,
				},
			},
			{
				title: `Warp X`,
				key: `warpx`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
			{
				title: `Warp Y`,
				key: `warpy`,
				type: `number`,
				update: v => parseInt( v ),
				atts: {
					min: 0,
					max: Math.pow( 2, 16 ) - 1,
				},
			},
		],
	},
] );

const createObject = ( object: MapObjectArgs ): MapObject => {
	const {
		type = 0,
		hidden = false,
		x = 0,
		y = 0,
		width = 1,
		height = 1,
		id = -1,
	} = object;
	return Object.freeze( {
		getProp: ( key: string ) => {
			if ( !( key in object ) ) {
				throw new Error( `Key ${ key } not found in object o’ type ${ type }.` );
			}
			return object[ key ];
		},
		type: () => type,
		id: () => id,
		hidden: () => hidden,
		xBlocks: () => x,
		xTiles: () => x * tilesPerBlock,
		xPixels: () => x * pixelsPerBlock,
		yBlocks: () => y,
		yTiles: () => y * tilesPerBlock,
		yPixels: () => y * pixelsPerBlock,
		widthBlocks: () => width,
		widthTiles: () => width * tilesPerBlock,
		widthPixels: () => width * pixelsPerBlock,
		heightBlocks: () => height,
		heightTiles: () => height * tilesPerBlock,
		heightPixels: () => height * pixelsPerBlock,
		rightBlocks: () => x + width,
		rightTiles: () => ( x + width ) * tilesPerBlock,
		rightPixels: () => ( x + width ) * pixelsPerBlock,
		bottomBlocks: () => y + height,
		bottomTiles: () => ( y + height ) * tilesPerBlock,
		bottomPixels: () => ( y + height ) * pixelsPerBlock,
		toJSON: () => object,
		update: ( newObject: MapObjectArgs ) => createObject( { ...object, ...newObject } ),
	} );
};

const createTypeGenerator = (
	types: readonly MapObjectType[],
	indexStart: number,
): readonly MapObjectTypeGenerator[] => Object.freeze( types.map( ( type, i ) => ( {
	name: type.name,
	create: type.create,
	type: indexStart + i,
} ) ) );

const getBlockTypeFactory = ( objectType: ObjectType ): readonly MapObjectType[] => {
	return ( objectType === ObjectType.sprite ) ? spriteTypes : blockTypes;
};

const getBlockTypeFactoryOfType = ( objectType: ObjectType ): readonly MapObjectTypeGenerator[] => {
	const objects = ( objectType === ObjectType.sprite )
		? spriteTypes
		: blockTypes;
	return Object.freeze( createTypeGenerator( objects, 0 ) );
};

const getOverworldTypeFactory = ( type: OverworldLayerType ): readonly MapObjectType[] => {
	return type === OverworldLayerType.sprite
		? owSpriteTypes
		: owTileTypes;
};

const getOverworldTypeGenerator = ( layerType: OverworldLayerType ): (
	id: number,
	objectType: number,
	x: number,
	y: number
) => MapObject => {
	const types = getOverworldTypeFactory( layerType );
	return ( id: number, objectType: number, x: number, y: number ): MapObject => {
		const type = types[ objectType ];
		if ( !type ) {
			throw new Error( `Invalid overworld tile type: ${ objectType }` );
		}
		const object : MapObjectArgs = type.create( id, x, y );
		object[ `type` ] = objectType;
		return createObject( object );
	};
};

const objectTypeHasOption = ( type: MapObjectType, key: string ): boolean => {
	const options = type.options;
	for ( let i = 0; i < options.length; i++ ) {
		if ( options[ i ].key === key ) {
			return true;
		}
	}
	return false;
};

// Keep # within object option’s min & max values, if they exist.
const objectLimitOption = ( type: MapObjectType, key: string, value: number ): number => {
	let min = 1;
	let max = Number.MAX_SAFE_INTEGER;
	const options = type.options;
	for ( let i = 0; i < options.length; i++ ) {
		if ( options[ i ].key === key ) {
			// @ts-expect-error - We have confirmed that this property exists on this object.
			if ( `min` in options[ i ].atts && typeof options[ i ].atts.min === `number` ) {
				// @ts-expect-error - We have confirmed that this property exists on this object.
				min = options[ i ].atts.min;
			}

			// @ts-expect-error - We have confirmed that this property exists on this object.
			if ( `max` in options[ i ].atts && typeof options[ i ].atts.max === `number` ) {
				// @ts-expect-error - We have confirmed that this property exists on this object.
				max = options[ i ].atts.max;
			}
		}
	}
	return Math.min( Math.max( value, min ), max );
};

const createObjectFromJSONDataGenerator = ( map: number, level: number ) => (
	object: Record<string, unknown>,
	l: number,
): MapObject => {
	if ( ! object || typeof object !== `object` ) {
		// eslint-disable-next-line max-len
		throw new Error( `Invalid block object data for object #${ l } o’ map #${ map } o’ level #${ level }` );
	}
	if ( typeof object[ `type` ] !== `number` ) {
		// eslint-disable-next-line max-len
		throw new Error( `Invalid block object type for object #${ l } o’ map #${ map } o’ level #${ level }` );
	}
	if ( typeof object[ `x` ] !== `number` ) {
		// eslint-disable-next-line max-len
		throw new Error( `Invalid block object x for object #${ l } o’ map #${ map } o’ level #${ level }` );
	}
	if ( typeof object[ `y` ] !== `number` ) {
		// eslint-disable-next-line max-len
		throw new Error( `Invalid block object y for object #${ l } o’ map #${ map } o’ level #${ level }` );
	}
	if ( `width` in object && typeof object[ `width` ] !== `number` ) {
		// eslint-disable-next-line max-len
		throw new Error( `Invalid block object width for object #${ l } o’ map #${ map } o’ level #${ level }` );
	}
	if ( `height` in object && typeof object[ `height` ] !== `number` ) {
		// eslint-disable-next-line max-len
		throw new Error( `Invalid block object height for object #${ l } o’ map #${ map } o’ level #${ level }` );
	}

	return createObject( {
		type: object.type,
		x: object.x,
		y: object.y,
		width: object.width as number,
		height: object.height as number,
		...object,
	} );
};

export {
	createObject,
	createObjectFromJSONDataGenerator,
	getBlockTypeFactory,
	getBlockTypeFactoryOfType,
	getOverworldTypeFactory,
	getOverworldTypeGenerator,
	objectLimitOption,
	objectTypeHasOption,
};
