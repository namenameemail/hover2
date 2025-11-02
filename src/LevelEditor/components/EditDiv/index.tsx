import React, { RefCallback, RefObject, useCallback, useEffect, useRef, useState } from "react";
import {
    DivChildId,
    DivParameters,
    DivState,
    ElementId,
    SizeUnit,
    Vec,
    Vec2NumberUnit
} from "../../store/divTree/types";
import { useSelector } from "react-redux";
import { selectDivById, selectDivTreeRootId, updateDivParameters } from "../../store/divTree";
import { selectEditorParams } from "../../store/editorParams";
import { ChildrenForm } from "./ChildrenForm";
import { selectActiveElementId } from "../../store/activeElement";
import { useEditorDispatch, useEditorSelector } from "../../store";
import { DivStyles, getStyles } from "./configureStyles";
import { selectImages } from "../../store/assets";
import styles from "./styles.module.css";
import { getDivSizeById, refService } from "./refService";
import { Inventory } from "./Inventory";
import { Vec2NumberUnitDrag } from "../../../inputs/Vec2NumberUnitDrag";


export interface EditDivProps extends Omit<React.HTMLProps<HTMLDivElement>, 'size'> {
    id: string;
    activePath: ElementId[]
    isRoot?: boolean;
    isInventoryItem?: boolean;
    parentAngle?: number;
    getParentSize: () => Vec;

    isParentActivePath?: boolean;
    isGrandParentActivePath?: boolean;
}

export function EditDiv(props: EditDivProps) {

    const rootId = useEditorSelector(selectDivTreeRootId);
    const getRootSize = getDivSizeById(rootId)

    const {
        id,
        activePath,
        isRoot,
        isInventoryItem,
        getParentSize,
        parentAngle = 0,
        isParentActivePath,
        isGrandParentActivePath,
        ...rest
    } = props;

    console.log(2)
    const state = useEditorSelector(selectDivById(id))


    const divRef = useRef<HTMLDivElement | null>(null);

    const setDivRef: RefCallback<HTMLDivElement> = useCallback((node) => {
        divRef.current = node;
        refService.registerRef(id, divRef, parentAngle);
    }, [divRef, id, parentAngle]);

    useEffect(() => {
        refService.registerRef(id, divRef, parentAngle);
        return () => {
            refService.unregisterRef(id)
        }
    }, [divRef, id, parentAngle]);

    const activeElementId = useSelector(selectActiveElementId);
    const dispatch = useEditorDispatch();

    const isActiveLeaf = id === activeElementId;
    const isActivePath = isRoot
        ? true
        : activePath.includes(id);

    console.log(activePath.includes(id), activePath,id)

    const {
        parameters: {
            color, size, startPoint, angle, text,
        },
        children,
    } = state;

    const handleMouseDown = useCallback((e: React.MouseEvent) => {

        e.stopPropagation();

    }, []);


    const editorParams = useSelector(selectEditorParams);


    const isInactiveStart = isGrandParentActivePath && !isParentActivePath;

    const opacity = isInactiveStart ? editorParams.inactivePathOpacity : 1;


    const handleDivParamsChange = useCallback((divParams: DivParameters, name?: string, isIntermediate?: boolean) => {
        dispatch(updateDivParameters({ id, divParams, nohistory: isIntermediate }));
    }, [id, state]);

    const getSize = useCallback(() => {
        const rootSize: Vec = getRootSize();

        const { borderWidth: parentBorderWidth = [0, SizeUnit.px] } = state.parameters || {};
        const parentSize: Vec = divRef?.current
            ? [divRef.current.offsetWidth - 2 * parentBorderWidth[0], divRef.current.offsetHeight - 2 * parentBorderWidth[0]]
            : rootSize;

        return parentSize;
    }, [state, divRef]);


    const handleDivSizeChange = useCallback((value: Vec2NumberUnit, name?: string, isIntermediate?: boolean) => {
        dispatch(updateDivParameters({
            id,
            divParams: {
                ...state.parameters,
                size: value
            },
            nohistory: isIntermediate
        }));
    }, [id, state]);
    const handleDivStartPointChange = useCallback((value: Vec2NumberUnit, name?: string, isIntermediate?: boolean) => {
        dispatch(updateDivParameters({
            id,
            divParams: {
                ...state.parameters,
                startPoint: value
            },
            nohistory: isIntermediate
        }));
    }, [id, state]);


    const images = useEditorSelector(selectImages);
    const [divStyles, setDivStyles] = useState<DivStyles | null>(null);

    const resizeHandler = useCallback(() => {
        const rootSize: Vec = getRootSize();
        setDivStyles(getStyles({
            state: state.parameters,
            isBlendActive: true,
            images,
            rootSize,
            isRoot,
            isInventoryItem
        }));
    }, [state.parameters, images, isRoot, isInventoryItem]);

    useEffect(() => {
        resizeHandler();
        window.addEventListener('resize', resizeHandler);
        return () => {
            window.removeEventListener('resize', resizeHandler);
        };
    }, [resizeHandler]);

    return (
        <div
            style={{
                ...divStyles?.origin,
                opacity,
            }}
            onMouseDown={handleMouseDown}
        >
            {!isRoot && !isInventoryItem && (<>
                <Vec2NumberUnitDrag
                    name={'size'}
                    className={styles.sizeHandler}
                    angle={parentAngle}
                    value={state.parameters.size}
                    onChange={handleDivSizeChange}
                    pointerLock={false}
                    getParentSize={getParentSize}
                    getRootSize={getRootSize}
                />
                <Vec2NumberUnitDrag
                    name={'startPoint'}
                    className={styles.posHandler}
                    angle={parentAngle}
                    value={state.parameters.startPoint}
                    onChange={handleDivStartPointChange}
                    pointerLock={false}
                    getParentSize={getParentSize}
                    getRootSize={getRootSize}
                />
            </>)}

            <div style={divStyles?.borderOrigin}></div>
            {isActiveLeaf && (
                <div style={divStyles?.pointerOrigin}></div>
            )}
            <div
                {...rest}
                ref={setDivRef}
                style={divStyles?.main}
                onMouseDown={handleMouseDown}
            >
                <div
                    style={divStyles?.text}>
                    {text}
                </div>
                {/*{parentAngle}*/}
                <ChildrenForm
                    parentRef={divRef}
                    isParentActiveLeaf={isActiveLeaf}
                    isParentActivePath={isActivePath}
                    isParentInactiveStart={isInactiveStart || false}
                    style={divStyles?.children}
                    parentAngle={parentAngle + angle}
                    parentId={id}
                >
                    {isActivePath && <div style={divStyles?.borderMain}></div>}
                    {isActiveLeaf && <div style={divStyles?.borderLeaf}></div>}
                    {!isActivePath && !isActiveLeaf && <div style={divStyles?.borderInactive}></div>}

                    {(isActivePath || editorParams.showInactivePath || state.parameters.isOpen) && (
                        children.map((id, childIndex) => {

                            return (
                                <EditDiv
                                    key={childIndex}
                                    id={id}
                                    activePath={activePath}
                                    parentAngle={parentAngle + angle}
                                    isParentActivePath={isActivePath || false}
                                    isGrandParentActivePath={isParentActivePath || false}
                                    getParentSize={getSize}
                                />
                            );
                        })
                    )}
                </ChildrenForm>

            </div>
            {isRoot && (
                <Inventory
                    activePath={activePath}/>
            )}
            {/*{isActiveLeaf && (*/}
            {/*    <DivForm*/}
            {/*        className={styles.form}*/}
            {/*        id={id}*/}
            {/*    />*/}
            {/*)}*/}
        </div>
    );
}

