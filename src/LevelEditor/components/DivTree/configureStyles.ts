import { CSSProperties } from "react";
import { DivPositionParameters, DivStyleParameters, SizeUnit, Vec } from "../../store/currentProject/tree/types";
import { Asset } from "../../store/currentProject/assets/types";
import { getSize } from "../EditDiv/helpers/configureStyles";
import { getNumberUnitCssValue, getVec2NumberUnitCssValue } from "../../utils/css";

export interface DivTreeNodeStyles {
    main: CSSProperties,
}

export const getStyles = (positionParameters: DivPositionParameters, state: DivStyleParameters, images: Asset[]): DivTreeNodeStyles => {

    const {
        color,
        shadowXYOffset = [[0, SizeUnit.px], [0, SizeUnit.px]],
        backgroundImageId,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize,

    } = state;
    const {
        size = [[0, SizeUnit.px], [0, SizeUnit.px]],
        startPoint = [[0, SizeUnit.px], [0, SizeUnit.px]],
        angle = 0,
    } = positionParameters;
    const imageBG = backgroundImageId ? images.find(({ id }) => id === backgroundImageId)?.objectUrl || '' : '';

    const cssSizeCoef = 3;

    const ratio = size[0][0] / size[1][0];

    const main = {
        backgroundColor: color,
        height: '40px',
        width: `${ratio * 40}px`,
        boxSizing: 'border-box',
        borderWidth: Math.min(8, (state.borderWidth?.[0] || 0) / 40 * cssSizeCoef) + (state.borderWidth?.[1] || ''),
        borderRadius: getNumberUnitCssValue([(state.borderRadius?.[0] || 0) / 40 * cssSizeCoef, state.borderRadius?.[1] || SizeUnit.px]),
        borderColor: state.borderColor,
        borderStyle: state.borderStyle,
        boxShadow: `${state.shadowInset ? 'inset ' : ''}${getVec2NumberUnitCssValue(shadowXYOffset, SizeUnit.px)} ${getNumberUnitCssValue(state.shadowBlur)} ${getNumberUnitCssValue(state.shadowSpread)} ${state.shadowColor}`,
        backgroundImage: imageBG ? `url(${imageBG})` : undefined,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize: 'cover',
    } as CSSProperties;

    return { main };
};