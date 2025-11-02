import { CSSProperties } from "react";
import { DivParameters, SizeUnit, Vec } from "../../store/divTree/types";
import { AssetImage } from "../../store/assets/types";
import { getSize } from "../EditDiv/configureStyles";
import { getNumberUnitCssValue, getVec2NumberUnitCssValue } from "../../utils/css";

export interface DivTreeNodeStyles {
    main: CSSProperties,
}

export const getStyles = (state: DivParameters, images: AssetImage[]): DivTreeNodeStyles => {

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
        backgroundColor: color,

        width: '100%',
        boxSizing: 'border-box',
        borderWidth: Math.min(8,state.borderWidth?.[0] || 0) + (state.borderWidth?.[1] || ''),
        borderRadius: state.borderRadius,
        borderColor: state.borderColor,
        borderStyle: state.borderStyle,
        boxShadow: `${state.shadowInset ? 'inset ' : ''}${getVec2NumberUnitCssValue(shadowXYOffset, SizeUnit.px)} ${getNumberUnitCssValue(state.shadowBlur)} ${getNumberUnitCssValue(state.shadowSpread)} ${state.shadowColor}`,
        backgroundImage: imageBG ? `url(${imageBG})` : undefined,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize,
    } as CSSProperties;

    return { main };
};