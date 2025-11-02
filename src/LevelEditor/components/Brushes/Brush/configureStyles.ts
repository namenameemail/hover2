import { CSSProperties } from "react";
import { AssetImage } from "../../../store/assets/types";
import { BrushStyleParameters } from "../../../store/brushes/types";
import { SizeUnit } from "../../../store/divTree/types";
import { getNumberUnitCssValue, getVec2NumberUnitCssValue } from "../../../utils/css";

export interface BrushStyles {
    main: CSSProperties,
}

export const getStyles = (state: BrushStyleParameters, images: AssetImage[]): BrushStyles => {

    const {
        color,
        shadowXYOffset = [[0, SizeUnit.px], [0, SizeUnit.px]],
        backgroundImageName,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize,
    } = state;
    const imageBG = backgroundImageName ? images.find(({ name }) => name === backgroundImageName)?.objectUrl || '' : '';


    const main = {
        width: 30,
        height: 20,
        backgroundColor: color || 'white',

        // border: '1px solid red',
        boxSizing: 'border-box',
        borderWidth: Math.min(8,state.borderWidth?.[0] || 0) + (state.borderWidth?.[1] || ''),
        borderRadius: state.borderRadius || 0,
        borderColor: state.borderColor || 'black',
        borderStyle: state.borderStyle || 'solid',
        boxShadow: `${state.shadowInset ? 'inset ' : ''}${getVec2NumberUnitCssValue(shadowXYOffset, SizeUnit.px)} ${getNumberUnitCssValue(state.shadowBlur)} ${getNumberUnitCssValue(state.shadowSpread)} ${state.shadowColor}`,
        backgroundImage: imageBG ? `url(${imageBG})` : undefined,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize,
    } as CSSProperties;

    return { main };
};