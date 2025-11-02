import { CSSProperties } from "react";
import { DivStyleParameters, SizeUnit, Vec } from "../../store/currentProject/tree/types";
import { AssetImage } from "../../store/currentProject/assets/types";
import { getSize } from "../EditDiv/helpers/configureStyles";
import { getNumberUnitCssValue, getVec2NumberUnitCssValue } from "../../utils/css";

export interface DivStyles {
    main: CSSProperties,
    text: CSSProperties,
}

export const getStyles = (state: DivStyleParameters, isBlendActive: boolean, images: AssetImage[], rootSize: Vec, isRoot?: boolean): DivStyles => {

    const {
        color,
        size = [[0, SizeUnit.px], [0, SizeUnit.px]],
        borderWidth = [0, SizeUnit.px],
        startPoint = [[0, SizeUnit.px], [0, SizeUnit.px]],
        shadowXYOffset = [[0, SizeUnit.px], [0, SizeUnit.px]],
        textShadowXYOffset = [[0, SizeUnit.px], [0, SizeUnit.px]],
        textPosition = [[0, SizeUnit.px], [0, SizeUnit.px]],
        backgroundImageId,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize,
    } = state;
    const imageBG = backgroundImageId ? images.find(({ id }) => id === backgroundImageId)?.objectUrl || '' : '';

    const width = `calc(${getSize(size[0][0], size[0][1], rootSize)} + ${2 * borderWidth[0]}${borderWidth[1]})`,
        height = `calc(${getSize(size[1][0], size[1][1], rootSize)} + ${2 * borderWidth[0]}${borderWidth[1]})`,
        left = `calc(${getSize(startPoint[0][0], startPoint[0][1], rootSize)} - ${getNumberUnitCssValue(borderWidth)})`,
        top = `calc(${getSize(startPoint[1][0], startPoint[1][1], rootSize)} - ${getNumberUnitCssValue(borderWidth)})`;


    const main = {
        backgroundColor: color,
        width,
        height,
        left,
        top,
        zIndex: state.zIndex,
        position: isRoot ? 'relative' : 'absolute',
        display: 'flex',
        boxSizing: 'border-box',

        transform: `rotate(${state.angle}deg)`,
        borderWidth: getNumberUnitCssValue(state.borderWidth),
        borderRadius: getNumberUnitCssValue(state.borderRadius),
        borderColor: state.borderColor,
        borderStyle: state.borderStyle,
        boxShadow: `${state.shadowInset ? 'inset ' : ''}${getVec2NumberUnitCssValue(shadowXYOffset, SizeUnit.px)} ${getNumberUnitCssValue(state.shadowBlur)} ${getNumberUnitCssValue(state.shadowSpread)} ${state.shadowColor}`,
        mixBlendMode: isBlendActive ? state.blendMode : 'normal',
        backgroundImage: imageBG ? `url(${imageBG})` : undefined,
        backgroundPosition,
        backgroundRepeat,
        backgroundSize,
    } as CSSProperties;


    const text = {
        fontSize: state.fontSize?.join('') || '',
        fontFamily: "'" + state.fontId + "'",
        fontStyle: state.fontStyle,
        fontWeight: state.fontWeight,
        color: state.textColour,
        position: 'absolute',
        left: textPosition[0].join(''),
        top: textPosition[1].join(''),
        textShadow: `${getVec2NumberUnitCssValue(textShadowXYOffset, SizeUnit.px)} ${getNumberUnitCssValue(state.textShadowBlur)} ${state.textShadowColor}`
    } as CSSProperties;

    return { main, text };
};