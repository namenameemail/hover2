import React, { CSSProperties, useCallback, useEffect, useMemo, useState } from "react";
import { Div, DivId, ReceivableCollectableParameters, Vec } from "../../store/currentProject/tree/types";
import { DivHover } from "../../../components/DivHover/DivHover";
import { getStyles, DivStyles } from "./helpers/configureStyles";
import { useEditorSelector } from "../../store";
import { selectFonts, selectImages } from "../../store/currentProject/assets";
import { refService } from "../EditDiv/refService";
import { selectActiveDivId, selectDivById, selectIdsPathById } from "../../store/currentProject/tree";


export interface ViewDivProps {
    id: string;
    path?: string;
    isRoot?: boolean;
    isInventoryItem?: boolean;
    isSelectorItem?: boolean;
    isReceivedDiv?: boolean;
    receiveParameters?: ReceivableCollectableParameters;
    openActivePath?: boolean;
    onClick?: (id: string) => void;
    activePath: DivId[];
    cycles: DivId[];
}

export function ViewDiv(props: ViewDivProps) {
    const {
        id,
        isRoot,
        path = '',
        openActivePath,
        activePath,
        isInventoryItem,
        isSelectorItem,
        isReceivedDiv,
        receiveParameters,
        onClick,
        cycles,
    } = props;

    const isCycle = cycles?.includes(id);

    const state = useEditorSelector(selectDivById(id));

    const { styleParameters, children } = state;

    const images = useEditorSelector(selectImages);
    const fonts = useEditorSelector(selectFonts);
    const activeElementId = useEditorSelector(selectActiveDivId);

    const idPath = useEditorSelector(selectIdsPathById(id));

    const isActiveLeaf = id === activeElementId;
    const isActivePath = isRoot ? true : activePath.includes(id);

    const [divStyles, setDivStyles] = useState<DivStyles | null>(null);

    const resizeHandler = useCallback(() => {
        const rootSize: Vec = [refService.refs['']?.ref.current?.offsetWidth || 0, refService.refs['']?.ref.current?.offsetHeight || 0];
        setDivStyles(
            getStyles(
                {
                    styleParameters: state.styleParameters,
                    behaviourParameters: state.behaviourParameters,
                    positionParameters: state.positionParameters,
                    isBlendActive: true,
                    images,
                    fonts,
                    rootSize,
                    isRoot,
                    isInventoryItem,
                    isSelectorItem,
                    isReceivedDiv,
                    receiveParameters,
                }
            )
        );
    }, [state, images, fonts, isRoot, isInventoryItem, isSelectorItem, isReceivedDiv, receiveParameters]);

    useEffect(() => {
        resizeHandler();
        window.addEventListener('resize', resizeHandler);
        return () => {
            window.removeEventListener('resize', resizeHandler);
        };
    }, [resizeHandler]);

    return (
        <DivHover
            id={id}
            open={(openActivePath ? isActivePath : false) || (state.behaviourParameters.isOpen && !isCycle)}
            // open={state.behaviourParameters.isOpen}
            style={divStyles?.main}
            openEvent={state.behaviourParameters.openEvent}
            closeEvent={state.behaviourParameters.closeEvent}
            collectEvent={state.behaviourParameters.collectableParameters.collectEvent}
            stopClickPropagation={state.behaviourParameters.stopClickPropagation && !isSelectorItem}
            onClick={onClick}
            path={path}
        >
            <div
                style={divStyles?.text}
            >
                {styleParameters.text}
            </div>
            {children.map((childId, childIndex) => {
                return (
                    <ViewDiv
                        cycles={cycles}
                        openActivePath={openActivePath}
                        activePath={activePath}
                        key={childIndex}
                        id={childId}
                        path={path ? `${path}-${childIndex}` : `${childIndex}`}
                    />
                );
            })}

            {state.behaviourParameters.receiverParameters.receivableCollectables.map((childId, childIndex) => {
                const isCycleStart = !cycles?.includes(childId) && idPath.includes(childId);

                return (
                    <ViewDiv
                        cycles={isCycleStart ? [...(cycles || []), childId] : cycles}
                        isReceivedDiv
                        receiveParameters={state.behaviourParameters.receiverParameters.receivableCollectablesParameters[childId]}
                        openActivePath={openActivePath}
                        activePath={activePath}
                        key={childIndex}
                        id={childId}
                        path={path ? `${path}-${children.length + childIndex}` : `${children.length + childIndex}`}
                    />
                );
            })}
        </DivHover>
    );
}
