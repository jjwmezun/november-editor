import { BackgroundColor, BackgroundColorType, Color } from "./types";
import { createColor } from "./palettes";

const backgroundColorTypeNames: Record<BackgroundColorType, string> = Object.freeze( {
	[ BackgroundColorType.flat ]: `Flat`,
	[ BackgroundColorType.toTop ]: `To Top`,
	[ BackgroundColorType.toTopRight ]: `To Top Right`,
	[ BackgroundColorType.toRight ]: `To Right`,
	[ BackgroundColorType.toBottomRight ]: `To Bottom Right`,
	[ BackgroundColorType.toBottom ]: `To Bottom`,
	[ BackgroundColorType.toBottomLeft ]: `To Bottom Left`,
	[ BackgroundColorType.toLeft ]: `To Left`,
	[ BackgroundColorType.toTopLeft ]: `To Top Left`,
} );

const convertBackgroundColorByteToType = ( byte: number ): BackgroundColorType => {
	switch ( byte ) {
		case 0:
			return BackgroundColorType.flat;
		case 1:
			return BackgroundColorType.toTop;
		case 2:
			return BackgroundColorType.toTopRight;
		case 3:
			return BackgroundColorType.toRight;
		case 4:
			return BackgroundColorType.toBottomRight;
		case 5:
			return BackgroundColorType.toBottom;
		case 6:
			return BackgroundColorType.toBottomLeft;
		case 7:
			return BackgroundColorType.toLeft;
		case 8:
			return BackgroundColorType.toTopLeft;
		default:
			throw new Error( `Invalid background color byte: ${ byte }` );
	}
};

const convertBackgroundColorTypeToByte = ( type: BackgroundColorType ): number => {
	switch ( type ) {
		case BackgroundColorType.flat:
			return 0;
		case BackgroundColorType.toTop:
			return 1;
		case BackgroundColorType.toTopRight:
			return 2;
		case BackgroundColorType.toRight:
			return 3;
		case BackgroundColorType.toBottomRight:
			return 4;
		case BackgroundColorType.toBottom:
			return 5;
		case BackgroundColorType.toBottomLeft:
			return 6;
		case BackgroundColorType.toLeft:
			return 7;
		case BackgroundColorType.toTopLeft:
			return 8;
		default:
			throw new Error( `Invalid background color type: ${ type }` );
	}
};

const convertStringtoBackgroundColorType = ( str: string ): BackgroundColorType => {
	switch ( str ) {
		case `flat`:
			return BackgroundColorType.flat;
		case `toTop`:
			return BackgroundColorType.toTop;
		case `toTopRight`:
			return BackgroundColorType.toTopRight;
		case `toRight`:
			return BackgroundColorType.toRight;
		case `toBottomRight`:
			return BackgroundColorType.toBottomRight;
		case `toBottom`:
			return BackgroundColorType.toBottom;
		case `toBottomLeft`:
			return BackgroundColorType.toBottomLeft;
		case `toLeft`:
			return BackgroundColorType.toLeft;
		case `toTopLeft`:
			return BackgroundColorType.toTopLeft;
		default:
			throw new Error( `Invalid background color type string: ${ str }` );
	}
};

const createBackgroundColor = (
	type: BackgroundColorType,
	firstColor: Color,
	secondColor: Color,
): BackgroundColor => {
	return Object.freeze( {
		get1stColor: () => firstColor,
		get2ndColor: () => secondColor,
		getType: () => type,
		toJSON: () => ( { type, firstColor: firstColor.toJSON(), secondColor: secondColor.toJSON() } ),
		update1stColor: ( newColor: Color ) => createBackgroundColor( type, newColor, secondColor ),
		update2ndColor: ( newColor: Color ) => createBackgroundColor( type, firstColor, newColor ),
		updateType: ( newType: BackgroundColorType ) => createBackgroundColor( newType, firstColor, secondColor ),
	} );
};

const createDefaultBackgroundColor = (): BackgroundColor => {
	return createBackgroundColor(
		BackgroundColorType.flat,
		createColor( 0, 0, 0, 0 ),
		createColor( 0, 0, 0, 0 ),
	);
};

export {
	backgroundColorTypeNames,
	convertBackgroundColorByteToType,
	convertBackgroundColorTypeToByte,
	convertStringtoBackgroundColorType,
	createBackgroundColor,
	createDefaultBackgroundColor,
};
