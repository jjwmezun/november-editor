interface BackgroundColor {
	get1stColor: () => Color,
	get2ndColor: () => Color,
	getType: () => BackgroundColorType,
	toJSON: () => object,
	update1stColor: ( newColor: Color ) => BackgroundColor,
	update2ndColor: ( newColor: Color ) => BackgroundColor,
	updateType: ( newType: BackgroundColorType ) => BackgroundColor,
}

interface BackgroundColorRenderer {
	render: () => void,
}

enum BackgroundColorType {
	flat = `flat`,
	toTop = `toTop`,
	toTopRight = `toTopRight`,
	toRight = `toRight`,
	toBottomRight = `toBottomRight`,
	toBottom = `toBottom`,
	toBottomLeft = `toBottomLeft`,
	toLeft = `toLeft`,
	toTopLeft = `toTopLeft`,
}

enum BlendMode {
	normal = `normal`,
	lighten = `lighten`,
	screen = `screen`,
	dodge = `dodge`,
	addition = `addition`,
	darken = `darken`,
	multiply = `multiply`,
	burn = `burn`,
	linearBurn = `linearBurn`,
	overlay = `overlay`,
	softLight = `softLight`,
	hardLight = `hardLight`,
	vividLight = `vividLight`,
	pinLight = `pinLight`,
	linearLight = `linearLight`,
	hardMix = `hardMix`,
	difference = `difference`,
	exclusion = `exclusion`,
	subtract = `subtract`,
	grainExtract = `grainExtract`,
	grainMerge = `grainMerge`,
	divide = `divide`,
}

interface ByteBlock {
	type: DataType,
	value: number,
}

interface ByteBlockRef {
	type: DataType,
	key: string,
}

interface CharacterEntry {
	getCharacter: () => string,
	getX: () => number,
	getY: () => number,
}

interface CharFreq {
	character: string;
	index: number;
	count: number;
	x: number;
	y: number;
}

interface CharItem {
	char: string,
	code: string,
}

interface Color {
	encode: () => ByteBlock,
	getList: () => number[],
	getOpenGLValue: () => ColorValue,
	hex: () => string,
	rgba: () => string,
	toJSON: () => object,
}

interface ColorValue {
	r: number,
	g: number,
	b: number,
	a: number,
}

interface ColorSelectorProps {
	palettes: PaletteList;
	selectedColor: number;
	selectedPalette: number;
	setSelectedColor: ( color: number ) => void;
}

interface Coordinates {
	x: number,
	y: number,
}

enum DataType {
	Uint8 = `Uint8`,
	Uint16 = `Uint16`,
	Uint32 = `Uint32`,
	Float32 = `Float32`,
	Int8 = `Int8`,
	Int16 = `Int16`,
	Int32 = `Int32`,
}

interface DecodedTextData {
	text: string,
	bytesUsed: number,
	remainingBytes: Uint8Array,
}

enum EditorStateType {
	normal = `normal`,
	move = `move`,
	wresizeHover = `wresizeHover`,
	wresizeMove = `wresizeMove`,
	hresizeHover = `hresizeHover`,
	hresizeMove = `hresizeMove`,
}

interface Goal {
	getId: () => number,
	getOption: ( key: string ) => GoalValue,
	getOptionData: ( key: string ) => number,
	getOptionText: ( key: string ) => string,
	toJSON: () => object,
	updateOption: ( key: string, value: GoalValue ) => Goal,
}

type GoalAtts = Record<string, GoalValue>;

interface GoalOptions {
	slug: string,
	title: string,
	type: string,
	default: GoalValue,
	atts: GoalAtts,
}

interface GoalTemplate {
	name: string,
	options?: GoalOptions[],
	exportData?: ByteBlockRef[],
}

type GoalValue = string | number | boolean;

interface Graphics {
	backgrounds: GraphicsEntry[],
	general: GraphicsEntry[],
	tilesets: GraphicsEntry[],
}

interface GraphicsEntry {
	clearAllTiles: () => void,
	clearTile: ( tileIndex: number ) => void,
	createTexture: ( ctx: WebGLRenderingContext, index: number ) => WebGLTexture,
	getData: () => GraphicsEntryRaw,
	getWidthTiles: () => number,
	getHeightTiles: () => number,
	getWidthPixels: () => number,
	getHeightPixels: () => number,
	getWidthBlocks: () => number,
	getHeightBlocks: () => number,
	getPixels: () => number[],
	importPixels: ( newPixels: number[], importWidth: number, importHeight: number, tileIndex: number ) => void,
	slug: () => string,
	title: () => string,
	toJSON: () => object,
	updateHeightTiles: ( newHeight: number ) => GraphicsEntry,
	updatePixels: ( newPixels: number[] ) => GraphicsEntry,
	updatePixel: ( color: number, x: number, y: number ) => void,
	updateTitle: ( newTitle: string ) => GraphicsEntry,
	updateWidthTiles: ( newWidth: number ) => GraphicsEntry,
}

interface GraphicsEntryRaw {
	pixels: number[],
	width: number,
	height: number,
}

enum GraphicsGeneral {
	charset = 0,
	overworld = 1,
}

enum GraphicsTilesets {
	global = 0,
	sprites = 1,
}

interface GraphicTile {
	animation: number;
	animationSpeed: number;
	flipx: boolean;
	flipy: boolean;
	priority: number;
	rotate: number;
	srcHeight: number;
	srcWidth: number;
	srcx: number;
	srcy: number;
	x: number;
	y: number;
}

enum GraphicsType {
	backgrounds = `backgrounds`,
	general = `general`,
	tilesets = `tilesets`,
}

interface GraphicsTypeInfo {
	name: string,
	widthTiles: number,
	heightTiles: number,
}

interface ImageLayerData {
	changeAlpha: ( newAlpha: number ) => Layer,
	changeBlendMode: ( newBlendMode: BlendMode ) => Layer,
	changeGraphics: ( newGraphics: number ) => Layer,
	changeMoveX: ( newMoveX: number ) => Layer,
	changeMoveY: ( newMoveY: number ) => Layer,
	changeOffsetX: ( newOffsetX: number ) => Layer,
	changeOffsetY: ( newOffsetY: number ) => Layer,
	changeRepeatX: ( newRepeatX: boolean ) => Layer,
	changeRepeatY: ( newRepeatY: boolean ) => Layer,
	changeScrollX: ( newScrollX: number ) => Layer,
	changeScrollY: ( newScrollY: number ) => Layer,
	getAlpha: () => number,
	getBlendMode: () => BlendMode,
	getGraphics: () => number,
	getMoveX: () => number,
	getMoveY: () => number,
	getOffsetX: () => number,
	getOffsetY: () => number,
	getRepeatX: () => boolean,
	getRepeatY: () => boolean,
	getScrollX: () => number,
	getScrollY: () => number,
}

interface Layer {
	changeType: ( newType: LayerType ) => Layer,
	getType: () => LayerType,
	getImageData: () => ImageLayerData,
	toJSON: () => object,
}

interface LayerList {
	forEach: ( callback: ( layer: Layer, index: number ) => void ) => void,
	get: ( index: number ) => Layer,
	map<T>( callback: ( layer: Layer, index: number ) => T ): T[],
	set: ( index: number, layer: Layer ) => LayerList,
}

interface LayerRenderer {
	render: () => void;
	setSelectedLayer: ( isSelected: boolean ) => void;
	updateAnimationFrame: ( frame: number ) => void;
	updateBackground: ( background: number ) => void;
	updateDimensions: ( width: number, height: number ) => void;
	updateObjects: ( objects: MapObject[] ) => void;
	updatePalette: ( palette: number ) => void;
	updateScrollX: ( windowScrollX: number ) => void;
}

enum LayerType {
	empty = `empty`,
	image = `image`,
	rain = `rain`,
	snow = `snow`,
}

interface Level {
	getGoal: () => Goal,
	getMaps: () => ArrayBuffer[],
	getProps: () => LevelProps,
	getPtsScore: () => number,
	getTimeScoreMinutes: () => number,
	getTimeScoreSeconds: () => number,
	toJSON: () => object,
	updateGoal: ( newGoal: Goal ) => Level,
	updateMaps: ( newMaps: ArrayBuffer[] ) => Level,
	updatePtsScore: ( newPtsScore: number ) => Level,
	updateTimeScoreMinutes: ( newTimeScoreMinutes: number ) => Level,
	updateTimeScoreSeconds: ( newTimeScoreSeconds: number ) => Level,
}

interface LevelData {
	goal: Goal,
	maps: ArrayBuffer[],
}

interface LevelEditorProps {
	closeLevel: () => void;
	graphics: Graphics;
	level: Level;
	name: string;
	paletteNames: readonly string[];
	palettes: PaletteList;
	setLevel: ( level: Level ) => void;
	updateLevelName: ( name: string ) => void;
}

interface LevelHeader {
	ptsScore: number,
	timeScoreMinutes: number,
	timeScoreSeconds: number,
}

interface LevelListProps {
	exitMode: () => void;
	generateLevelNameUpdater: ( index: number ) => ( name: string ) => void;
	levels: Level[];
	setLevels: ( levels: Level[] ) => void;
	setSelectedLevel: ( index: number ) => void;
	text: Text;
}

interface LevelModeProps {
	exitMode: () => void;
	graphics: Graphics;
	levels: Level[];
	palettes: PaletteList;
	setLevels: ( levels: Level[] ) => void;
	setText: ( text: Text ) => void;
	text: Text;
}

interface LevelProps { goal: Goal, maps: ArrayBuffer[] }

interface LvMap {
	addBlock( o: MapObjectArgs ): LvMap,
	addSprite( o: MapObjectArgs ): LvMap,
	getBackgroundColor: () => BackgroundColor,
	getBlocks: () => readonly MapObject[],
	getHeightBlocks: () => number,
	getHeightPixels: () => number,
	getProps: () => LvMapProps,
	getSprites: () => readonly MapObject[],
	getWidthBlocks: () => number,
	getWidthPixels: () => number,
	removeBlock: ( index: number ) => LvMap,
	removeSprite: ( index: number ) => LvMap,
	toJSON: () => object,
	updateBlock: ( index: number, o: MapObjectArgs ) => LvMap,
	updateBackgroundColor: ( newType: BackgroundColor ) => LvMap,
	updateBackgroundLayer: ( index: number, newLayer: Layer ) => LvMap,
	updateHeight: ( newHeight: number ) => LvMap,
	updateForegroundLayer: ( index: number, newLayer: Layer ) => LvMap,
	updatePalette: ( newPalette: number ) => LvMap,
	updateSprite: ( index: number, o: MapObjectArgs ) => LvMap,
	updateWidth: ( newWidth: number ) => LvMap,
}

interface LvMapByteProps {
	backgroundColor: BackgroundColor,
	width: number,
	height: number,
	palette: number,
}

interface LvMapProps {
	backgroundColor: BackgroundColor,
	backgroundLayers: LayerList,
	foregroundLayers: LayerList,
	height: number,
	blocks: MapObject[],
	palette: number,
	sprites: MapObject[],
	width: number,
}

enum MapEditorMode {
	block = `block`,
	sprite = `sprite`,
	background = `background`,
	foreground = `foreground`,
}

interface MapEditorProps {
	graphics: Graphics;
	maps: ArrayBuffer[];
	paletteNames: readonly string[];
	palettes: PaletteList;
	selectedMap: LvMap;
	selectedMapIndex: number;
	setMaps: ( maps: ArrayBuffer[] ) => void;
	setSelectedMap: ( map: LvMap ) => void;
}

interface MapObject {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	getProp: ( key: string ) => any,
	id: () => number,
	hidden: () => boolean,
	type: () => number,
	xBlocks: () => number,
	xTiles: () => number,
	xPixels: () => number,
	yBlocks: () => number,
	yTiles: () => number,
	yPixels: () => number,
	widthBlocks: () => number,
	widthTiles: () => number,
	widthPixels: () => number,
	heightBlocks: () => number,
	heightTiles: () => number,
	heightPixels: () => number,
	rightBlocks: () => number,
	rightTiles: () => number,
	rightPixels: () => number,
	bottomBlocks: () => number,
	bottomTiles: () => number,
	bottomPixels: () => number,
	toJSON: () => object,
	update: ( newObject: object ) => MapObject,
}

interface MapObjectArgs {
	id?: number,
	type?: number,
	x?: number,
	y?: number,
	width?: number,
	height?: number,
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[key: string]: any,
}

interface MapObjectTypeOption {
	title: string,
	key: string,
	type: string,
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	update: ( v: any ) => any,
	atts: object,
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	extraUpdate?: ( object: MapObject, v: any ) => object,
}

interface MapObjectType {
	name: string,
	create: ( id: number, x: number, y: number ) => MapObjectArgs,
	generateHighlight: ( object: MapObject ) => Rect[],
	generateTiles: ( object: MapObject ) => GraphicTile[],
	exportData: ByteBlockRef[],
	options: MapObjectTypeOption[],
}

interface MapObjectTypeGenerator {
	name: string,
	create: ( id: number, x: number, y: number ) => MapObjectArgs,
	type: number,
}

interface MapRenderer {
	changeMap: ( map: LvMap ) => void,
	render: () => void,
	updateAnimationFrame: ( frame: number ) => void,
	updateBackground: ( selectedLayer: number, backgroundLayers: LayerList ) => void,
	updateBackgroundColor: ( backgroundColor: BackgroundColor ) => void,
	updateBlocks: ( blocks: readonly MapObject[] ) => void,
	updateDimensions: ( width: number, height: number, magnification: number ) => void,
	updateForeground: ( selectedLayer: number, foregroundLayers: LayerList ) => void,
	updateGridOpacity: ( opacity: number ) => void,
	updatePalette: ( palette: number ) => void,
	updateSprites: ( sprites: readonly MapObject[] ) => void,
	setSelectedLayer: ( editorMode: MapEditorMode | null, selectedLayer: number | null ) => void,
	setSelectedObject: ( object: MapObject | null, objectType: ObjectType ) => void,
	setSelectedTile: ( x: number | null, y: number | null ) => void,
	updateScrollX: ( windowScrollX: number ) => void,
}

interface Mat3 {
	getList: () => number[];
	rotateX: ( angle: number ) => Mat3;
	rotateY: ( angle: number ) => Mat3;
	rotateZ: ( angle: number ) => Mat3;
	scale: ( v: [ number, number ] ) => Mat3;
	translate: ( v: [ number, number ] ) => Mat3;
}

interface Mode {
	name: string;
	slug: string;
}

interface MousePosition {
	x: number,
	y: number,
}

interface ObjectRenderer {
	render: () => void;
	setSelectedLayer: ( isSelected: boolean ) => void;
	updateAnimationFrame: ( frame: number ) => void;
	updateDimensions: ( width: number, height: number ) => void;
	updateObjects: ( objects: readonly MapObject[] ) => void;
	updatePalette: ( palette: number ) => void;
}

enum ObjectType {
	block = `block`,
	sprite = `sprite`,
}

interface Overworld {
	addMap: () => Overworld;
	getEventsList: () => OverworldEventsList;
	getMapsList: () => readonly OverworldMap[];
	encode: () => ByteBlock[];
	moveMapDown: ( index: number ) => Overworld;
	moveMapUp: ( index: number ) => Overworld;
	removeMap: ( index: number ) => Overworld;
	toJSON: () => object;
	updateMap: ( index: number, map: OverworldMapData ) => Overworld;
}

interface OverworldEventsList {
	addEvent: () => Overworld,
	encode: ( maps: readonly OverworldMap[] ) => ByteBlock[],
	forEach: ( callback: ( event: OverworldEvent, index: number ) => void ) => void,
	getEntry: ( index: number ) => OverworldEvent,
	getEvents: () => readonly OverworldEvent[],
	getLength: () => number,
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	map: ( callback: ( event: OverworldEvent, index: number ) => any ) => any[],
	removeEvent: ( index: number ) => Overworld,
	toJSON: () => object[],
	updateEvent: ( index: number, event: OverworldEvent ) => Overworld,
}

interface OverworldEventUpdateRemove {
	encode: () => ByteBlock[];
	getObjectId: () => number,
	toJSON: () => object,
}

interface OverworldEventUpdateAdd {
	encode: () => ByteBlock[];
	getObject: () => MapObject,
	toJSON: () => object,
}

interface OverworldEventUpdateChange {
	encode: ( objectType: number ) => ByteBlock[];
	getChanges: () => MapObjectArgs,
	getObjectId: () => number,
	toJSON: () => object,
}

enum OverworldEventUpdateType {
	add = `add`,
	change = `change`,
	remove = `remove`,
}

interface OverworldEventUpdate {
	encode: ( maps: readonly OverworldMap[], events: readonly OverworldEvent[] ) => ByteBlock[];
	getObjectId: () => number,
	getMap: () => number,
	getType: () => OverworldEventUpdateType,
	getUpdate: () => OverworldEventUpdateAdd | OverworldEventUpdateChange | OverworldEventUpdateRemove,
	toJSON: () => object,
}

interface OverworldEventFrame {
	addEventAdd: ( map: number, object: MapObject ) => OverworldEventFrame,
	addEventChange: ( map: number, objectId: number, changes: object ) => OverworldEventFrame,
	addEventRemove: ( map: number, objectId: number ) => OverworldEventFrame,
	encode: ( maps: readonly OverworldMap[], events: readonly OverworldEvent[] ) => ByteBlock[];
	getDuration: () => number,
	getUpdates: () => readonly OverworldEventUpdate[],
	getUpdateById: ( objectId: number, mapId: number ) => OverworldEventUpdate | null,
	removeUpdate: ( mapId: number, objectId: number ) => OverworldEventFrame,
	toJSON: () => object,
	updateDuration: ( newDuration: number ) => OverworldEventFrame,
	updateEvent: ( objectId: number, mapId: number, changes: object ) => OverworldEventFrame,
}

interface OverworldEvent {
	addFrame: () => OverworldEvent,
	encode: ( maps: readonly OverworldMap[], events: readonly OverworldEvent[] ) => ByteBlock[];
	getEntry: ( index: number ) => OverworldEventFrame,
	getFrames: () => readonly OverworldEventFrame[];
	getLength: () => number,
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	map: ( callback: ( frame: OverworldEventFrame, index: number ) => any ) => any[],
	removeLatestFrame: () => OverworldEvent,
	toJSON: () => object,
	updateFrame: ( index: number, frame: OverworldEventFrame ) => OverworldEvent,
}

interface OverworldEventControlsProps {
	eventsList: OverworldEventsList,
	layerMode: OverworldLayerType,
	selectedEvent: number,
	selectedEventFrame: number,
	setOverworld: ( overworld: Overworld ) => void,
	setSelectedEvent: ( index: number ) => void,
	setSelectedEventFrame: ( frame: number ) => void,
	setSelectedObject: ( object: number | null ) => void,
	updateEventFrame: ( frame: OverworldEventFrame, i: number ) => void,
	updateSelectedEventFrame: ( frame: OverworldEventFrame ) => void,
}

interface OverworldGridCanvasProps {
	graphics: GraphicsEntry,
	layerMode: OverworldLayerType,
	map: OverworldMap,
	palettes: PaletteList,
	selectedEventFrames: readonly OverworldEventFrame[],
	selectedFrame: number,
	selectedObject: number | null,
	selectedObjectType: number,
	setOverworld: ( overworld: Overworld ) => void,
	setSelectedObject: ( object: number | null ) => void,
	updateSelectedEventFrame: ( frame: OverworldEventFrame ) => void,
}

interface OverworldLayerControlsProps {
	overworldEditorMode: OverworldLayerType;
	setOverworldEditorMode: ( mode: OverworldLayerType ) => void;
}

enum OverworldLayerType {
	block = `block`,
	sprite = `sprite`,
}

interface OverworldObjectRenderer {
	render: () => void;
	setSelectedLayer: ( isSelected: boolean ) => void;
	updateAnimationFrame: ( frame: number ) => void;
	updateDimensions: ( width: number, height: number ) => void;
	updateObjects: ( objects: readonly MapObject[] ) => void;
	updatePalette: ( palette: number ) => void;
}

interface OverworldMap {
	addBlock: ( object: MapObject ) => Overworld;
	addSprite: ( object: MapObject ) => Overworld;
	getBlocks: () => readonly MapObject[];
	getHeightBlocks: () => number;
	getHeightPixels: () => number;
	getHeightTiles: () => number;
	getId: () => number;
	getLatestId: () => number;
	getSprites: () => readonly MapObject[];
	getWidthBlocks: () => number;
	getWidthPixels: () => number;
	getWidthTiles: () => number;
	encode: () => ByteBlock[];
	removeBlock: ( index: number ) => Overworld;
	removeSprite: ( index: number ) => Overworld;
	toJSON: () => object;
	updateBlock: ( id: number, object: MapObjectArgs ) => Overworld;
	updateSprite: ( id: number, object: MapObjectArgs ) => Overworld;
	updateHeight: ( newHeight: number ) => Overworld;
	updateWidth: ( newWidth: number ) => Overworld;
}

interface OverworldMapControlsProps {
	addMap: () => void;
	generateMapSelector: ( index: number ) => () => void;
	maps: readonly OverworldMap[];
	moveMapDown: () => void;
	moveMapUp: () => void;
	removeMap: () => void;
	selectedMap: number;
}

interface OverworldMapData {
	blocks: readonly MapObject[];
	height: number;
	id: number;
	latestId: number;
	sprites: readonly MapObject[];
	width: number;
}

interface OverworldMapOptionsProps {
	map: OverworldMap;
	setOverworld: ( overworld: Overworld ) => void;
}

interface OverworldModeProps {
	exitMode: () => void,
	graphics: GraphicsEntry,
	overworld: Overworld,
	palettes: PaletteList,
	setOverworld: ( overworld: Overworld | ( ( overworld: Overworld ) => Overworld ) ) => void,
}

interface OverworldObjectControlsProps {
	typesFactory: readonly MapObjectType[],
	selectedObjectType: number,
	setSelectedObjectType: ( type: number ) => void,
}

interface OverworldRenderer {
	render: () => void,
	updateAnimationFrame: ( frame: number ) => void,
	updateBlocks: ( blocks: readonly MapObject[] ) => void,
	updateHoverTile: ( x: number, y: number ) => void,
	updateResolution: ( width: number, height: number, zoom: number ) => void,
	updateSelectedObject: ( object: MapObject | null, layerMode: OverworldLayerType ) => void,
	updateSelectedLayer: ( layerMode: OverworldLayerType ) => void,
	updateShowGrid: ( _showGrid: boolean ) => void,
	updateSprites: ( sprites: readonly MapObject[] ) => void,
}

interface Palette {
	getList: () => number[],
	encodeColors: () => ByteBlock[],
	mapColors: <Type>( action: ( color: Color, index: number ) => Type, ignoreFirst: boolean ) => Type[],
	nthColor: ( index: number ) => Color,
	toJSON: () => object,
	updateColor: ( index: number, newColor: Color ) => Palette,
}

interface PaletteData {
	palettes: PaletteSystem,
	remainingBytes: Uint8Array,
}

interface PaletteList {
	addBlankPalette: () => PaletteList,
	createTexture: ( ctx: WebGLRenderingContext, index: number ) => WebGLTexture,
	encodeColors: () => ByteBlock[],
	getLength: () => number,
	map: <Type>( action: ( palette: Palette, index: number ) => Type ) => Type[],
	nth: ( index: number ) => Palette,
	removePalette: ( index: number ) => PaletteList,
	updatePalette: ( index: number, newPalette: Palette ) => PaletteList,
}

interface PaletteModeProps {
	palettes: PaletteSystem,
	exitMode: () => void,
	setText: ( text: Text ) => void,
	text: Text,
	updatePalette: ( type: string, palettes: PaletteList ) => void,
}

interface PaletteSystem {
	main: PaletteList,
	overworld: PaletteList,
}

enum PaletteType {
	main = `main`,
	overworld = `overworld`
}

interface Rect {
	x: number,
	y: number,
	width: number,
	height: number,
}

interface RenderObject {
	addAttribute: (
		name: string,
		size: number,
		type: GLenum,
		normalized: boolean,
		stride: number,
		offset: number,
	) => void;
	addInstanceAttribute: (
		name: string,
		size: number,
		type: GLenum,
		normalized: boolean,
		stride: number,
		offset: number,
	) => void;
	addTextureUniform: ( name: string, index: number, texture: WebGLTexture ) => void;
	addUniform: ( name: string, type: string, value: number | Float32Array | number[] ) => void;
	render: () => void;
	renderInstances: ( instances: number ) => void;
}

interface SelectModeProps {
	setMode: ( mode: number ) => void;
}

interface Shader {
	type: ShaderType;
	source: string;
}

enum ShaderType {
	VERTEX_SHADER = `VERTEX_SHADER`,
	FRAGMENT_SHADER = `FRAGMENT_SHADER`,
}

interface Text {
	addBlankCharacter: () => Text,
	addLevelMessage: () => Text,
	addPaletteNameMain: () => Text,
	addPaletteNameOverworld: () => Text,
	encodeCharacters: () => readonly ByteBlock[],
	getCharacter: ( index: number ) => CharacterEntry,
	getCharacterList: () => readonly CharacterEntry[],
	getGeneralList: () => readonly TextGeneralEntry[],
	getGoalList: () => readonly TextGoalEntry[],
	getLevelMessage: ( index: number ) => string,
	getLevelMessagesList: () => readonly string[],
	getLevelName: ( levelIndex: number ) => string,
	getPaletteNameMain: ( index: number ) => string,
	getPaletteNameOverworld: ( index: number ) => string,
	getPaletteNamesMainList: () => readonly string[],
	getPaletteNamesOverworldList: () => readonly string[],
	removeCharacter: ( index: number ) => Text,
	removePaletteNameMain: ( index: number ) => Text,
	removePaletteNameOverworld: ( index: number ) => Text,
	setCharacterX: ( index: number, value: number ) => Text,
	setCharacterY: ( index: number, value: number ) => Text,
	toJSON: () => object,
	updateCharacter: ( index: number, value: string ) => Text,
	updateGeneral: ( key: TextGeneralKey, value: string ) => Text,
	updateGoal: ( key: TextGoalKey, value: string ) => Text,
	updateLevelMessage: ( index: number, value: string ) => Text,
	updateLevelName: ( levelIndex: number, value: string ) => Text,
	updatePaletteNameMain: ( index: number, value: string ) => Text,
	updatePaletteNameOverworld: ( index: number, value: string ) => Text,
}

interface TextGeneralEntry {
	getKey: () => TextGeneralKey,
	getTitle: () => string,
	getValue: () => string,
}

interface TextGoalEntry {
	getKey: () => TextGoalKey,
	getTitle: () => string,
	getValue: () => string,
}

enum TextGeneralKey {
	success = `success`,
	failure = `failure`,
	startGame = `startGame`,
	exitGame = `exitGame`,
}

enum TextGoalKey {
	general = `general`,
	avoidMoney = `avoidMoney`,
	collectMoney = `collectMoney`,
	doNothing = `doNothing`,
	pastRightEdge = `pastRightEdge`,
	starving = `starving`,
	stopOnOff = `stopOnOff`,
	survival = `survival`,
	timed = `timed`,
	warp = `warp`,
	killAll = `killAll`,
}

interface TextNode {
	character: string | null,
	frequency: number,
	code: number[],
	x: number,
	y: number,
}

interface TextPalettes {
	main: string[],
	overworld: string[],
}

interface TextTrie {
	character: string | null,
	frequency: number,
	children: TextTrie[] | null,
	code: number[],
	x: number,
	y: number,
}

interface TileEditorProps {
	clearAllTiles: () => void,
	clearTile: () => void,
	drawPixel: ( x: number, y: number ) => void,
	graphics: GraphicsEntry,
	palettes: PaletteSystem,
	selectedColor: number,
	selectedPalette: number,
	tileX: number,
	tileY: number,
}

interface TileGridProps {
	graphics: GraphicsEntry,
	palettes: PaletteSystem,
	selectedPalette: number,
	selectedTile: number | null,
	setSelectedTile: ( tile: number ) => void,
}

interface TileGridRenderer {
	render: ( hovered: Coordinates, selected: Coordinates | null, showGridLines: boolean ) => void,
	updateSelectedPalette: ( selectedPalette: number ) => void,
	updateResolution: ( width: number, height: number ) => void,
	updateGraphics: ( graphics: GraphicsEntry ) => void,
}

interface TileRenderer {
	render: () => void,
	updateBrush: ( x: number, y: number, brushSize: number ) => void,
	updateResolution: ( width: number, height: number ) => void,
	updateSelected: ( x: number, y: number ) => void,
	updateSelectedColor: ( color: number ) => void,
	updateSelectedPalette: ( selectedPalette: number ) => void,
	updateGraphicsEntry: ( graphics: GraphicsEntry ) => void,
}

interface TileRendererArgs {
	srcx?: number,
	srcy?: number,
	x?: number,
	y?: number,
	w?: number,
	h?: number,
}

interface WebGL2Program {
	getAttribLocation: ( name: string ) => number;
	setUniform1f: ( name: string, value: number ) => void;
	setUniform1i: ( name: string, value: number ) => void;
	setUniform2f: ( name: string, v1: number, v2: number ) => void;
	setUniformMatrix3fv: ( name: string, value: Float32Array ) => void;
	use: () => void;
}

interface ElectronAPI {
	compress: ( data: Buffer, name: string ) => void,
	decompress: ( data: Buffer, name: string ) => void,
	enableSave: () => void,
	export: ( data: DataView ) => void,
	exportMap: ( map: ArrayBuffer ) => void,
	importMap: () => void,
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	on: ( channel: string, listener: ( _event: any, data: any, ...args: any[] ) => void ) => void,
	openTileImportWindow: () => void,
	openTileExportWindow: ( graphics: GraphicsEntryRaw ) => void,
	remove: ( channel: string ) => void,
	save: ( data: string ) => void,
}

declare global {
	interface Window { electronAPI: ElectronAPI; }
}

export {
	BackgroundColor,
	BackgroundColorRenderer,
	BackgroundColorType,
	BlendMode,
	ByteBlock,
	ByteBlockRef,
	CharacterEntry,
	CharFreq,
	CharItem,
	Color,
	ColorValue,
	ColorSelectorProps,
	Coordinates,
	DataType,
	DecodedTextData,
	EditorStateType,
	Goal,
	GoalAtts,
	GoalOptions,
	GoalTemplate,
	GoalValue,
	Graphics,
	GraphicsEntry,
	GraphicsEntryRaw,
	GraphicsGeneral,
	GraphicsTilesets,
	GraphicTile,
	GraphicsType,
	GraphicsTypeInfo,
	ImageLayerData,
	Layer,
	LayerList,
	LayerRenderer,
	LayerType,
	Level,
	LevelData,
	LevelEditorProps,
	LevelHeader,
	LevelListProps,
	LevelModeProps,
	LevelProps,
	LvMap,
	LvMapByteProps,
	LvMapProps,
	MapEditorMode,
	MapEditorProps,
	MapObject,
	MapObjectArgs,
	MapObjectType,
	MapObjectTypeGenerator,
	MapRenderer,
	Mat3,
	Mode,
	MousePosition,
	ObjectRenderer,
	ObjectType,
	Overworld,
	OverworldEvent,
	OverworldEventsList,
	OverworldEventControlsProps,
	OverworldEventUpdate,
	OverworldEventUpdateAdd,
	OverworldEventUpdateChange,
	OverworldEventUpdateRemove,
	OverworldEventUpdateType,
	OverworldEventFrame,
	OverworldGridCanvasProps,
	OverworldLayerControlsProps,
	OverworldLayerType,
	OverworldObjectRenderer,
	OverworldMap,
	OverworldMapControlsProps,
	OverworldMapData,
	OverworldMapOptionsProps,
	OverworldModeProps,
	OverworldObjectControlsProps,
	OverworldRenderer,
	Palette,
	PaletteData,
	PaletteList,
	PaletteModeProps,
	PaletteSystem,
	PaletteType,
	Rect,
	RenderObject,
	SelectModeProps,
	Shader,
	ShaderType,
	Text,
	TextGeneralEntry,
	TextGoalEntry,
	TextGeneralKey,
	TextGoalKey,
	TextNode,
	TextPalettes,
	TextTrie,
	TileEditorProps,
	TileGridProps,
	TileGridRenderer,
	TileRenderer,
	TileRendererArgs,
	WebGL2Program,
};
