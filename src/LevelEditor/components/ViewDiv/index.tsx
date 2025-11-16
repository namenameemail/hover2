import { useCallback, useEffect, useState } from "react";
import { DivId, ReceivableCollectableParameters, Vec } from "../../store/currentProject/tree/types";
import { DivHover } from "../../../components/DivHover/DivHover";
import { getStyles, DivStyles } from "./helpers/configureStyles";
import { useViewContext, ViewContextValue } from "../Preview/context/ViewContext";
import { useDivRefContext } from "../Preview/context/DivRefContext";
import { useViewData } from "./context/ViewDataContext";
import { useDivRefRegistration } from "../../services/divRefService/hooks/useDivRefRegistration";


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
    activePath?: DivId[];
    cycledDivsIds?: DivId[];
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
        cycledDivsIds = [],
    } = props;

    const { rootId, images, fonts, getDivById, getIdsPathById: getIdsPath, getImagePath } = useViewData();
    const idPath = getIdsPath(id);
    const state = getDivById(id);

    const viewContext = useViewContext();

    const { getRootSize } = viewContext;

    const isCycle = cycledDivsIds?.includes(id);

    const { styleParameters, children } = state;

    const isActivePath = isRoot ? true : !!activePath?.includes(id);

    const [divStyles, setDivStyles] = useState<DivStyles | null>(null);

    // const { refService } = useDivRefContext();
    // const getRootSize = useCallback(() => refService.current?.getDivSizeById(rootId) || [0, 0], [rootId]);


    const resizeHandler = useCallback(() => {
        const rootSize: Vec = getRootSize();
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
                    getImagePath,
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

    // const [divRef, setDivRef] = useDivRefRegistration(
    //     refService.current,
    //     id,
    //     refService.current?.refs[id]?.parentAngle || 0//??    parentAngle
    // );

    return (
        <DivHover
            // divRef={setDivRef}
            id={id}
            open={(openActivePath ? isActivePath : false) || (state.behaviourParameters.isOpen && !isCycle)}
            style={divStyles?.main}
            openEvent={state.behaviourParameters.openEvent}
            closeEvent={state.behaviourParameters.closeEvent}
            collectEvent={state.behaviourParameters.collectableParameters.collectEvent}
            onCollect={viewContext.isActive ? (viewContext as ViewContextValue).onCollect : undefined}
            isReceiving={viewContext.isActive && !!(viewContext as ViewContextValue).state.currentActiveCollectableId}
            onReceive={viewContext.isActive ? (viewContext as ViewContextValue).onReceive : undefined}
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
                        cycledDivsIds={cycledDivsIds}
                        openActivePath={openActivePath}
                        activePath={activePath}
                        key={childIndex}
                        id={childId}
                        path={path ? `${path}-${childIndex}` : `${childIndex}`}
                    />
                );
            })}

            {/*// receivableCollectables*/}
            {state.behaviourParameters.receiverParameters.receivableCollectables.map((childId, childIndex) => {
                const isCycleStart = !cycledDivsIds?.includes(childId) && idPath.includes(childId);

                return (
                    <ViewDiv
                        cycledDivsIds={isCycleStart
                            ? [...(cycledDivsIds || []), childId]
                            : cycledDivsIds
                        }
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
