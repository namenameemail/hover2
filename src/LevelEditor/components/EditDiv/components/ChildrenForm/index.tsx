import { DivState, ElementId, SizeUnit, Vec } from "../../../store/divTree/types";
import React, { CSSProperties, ReactNode, RefObject, useCallback, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectEditorParams } from "../../../store/editorParams";
import { addChildren, selectDivTreeRootId } from "../../../store/divTree";
import cn from "classnames";
import styles from "../../../styles.module.css";
import { DragEvent, DragHandler, DragHandlerImperativeHandler, getRandomColor } from 'bbuutoonnss';
import { setActiveElement } from "../../../store/activeElement";
import { selectCurrentBrush } from "../../../store/brushes";
import { getDivSizeById } from "../refService";
import { getValueChangeByUnit } from "../../../../components/inputs/Vec2NumberUnitDrag";
import { useEditorSelector } from "../../../store";

export interface ChildrenFormProps {
    isParentActivePath?: boolean;
    isParentActiveLeaf?: boolean;
    isParentInactiveStart?: boolean;
    className?: string;

    parentId: ElementId;
    parentAngle: number;

    children?: ReactNode;
    parentRef: RefObject<HTMLElement>;
    style?: CSSProperties;
}

export function ChildrenForm(props: ChildrenFormProps) {

    const rootId = useEditorSelector(selectDivTreeRootId);
    const getRootSize = getDivSizeById(rootId)

    const editorParams = useSelector(selectEditorParams);
    const currentBrush = useSelector(selectCurrentBrush);
    const dispatch = useDispatch();

    const dragHandlerRef = useRef<DragHandlerImperativeHandler>(null);

    const {
        children,
        className,
        parentId,
        parentAngle,
        isParentActivePath = true,
        isParentActiveLeaf,
        isParentInactiveStart,
        parentRef,
        style,
    } = props;

    const [startPoint, setStartPoint] = useState<[number, number] | null>(null);
    const [size, setSize] = useState<[number, number] | null>(null);

    const handleDrag = useCallback((event: DragEvent, e: MouseEvent) => {

        e.stopPropagation()
        setSize([event.x, event.y]);
    }, []);

    const handleDragStart = useCallback((event: DragEvent, e: PointerEvent) => {
        e.stopPropagation()
        setStartPoint([e.offsetX, e.offsetY]);
        setSize([0, 0]);
        if (isParentActiveLeaf) {

        } else {
            dispatch(setActiveElement(parentId));
        }
    }, [parentId, isParentActiveLeaf]);

    const handleDragEnd = useCallback((event: DragEvent, e: PointerEvent) => {
        if (!parentRef.current) {
            return;
        }
        const parentSize = [dragHandlerRef.current?.divRef.current?.offsetWidth || 0, dragHandlerRef.current?.divRef.current?.offsetHeight || 0];
        const rootSize: Vec = getRootSize();

        if (startPoint && size?.[0] && size?.[1]) {

            const absoluteStartPoint = [
                size[0] > 0 ? startPoint[0] : startPoint[0] + size[0],
                size[1] > 0 ? startPoint[1] : startPoint[1] + size[1],
            ];
            const absoluteSize = [
                size[0] > 0 ? size[0] : -size[0],
                size[1] > 0 ? size[1] : -size[1]
            ];
            const {
                startXUnit = SizeUnit.px,
                startYUnit = SizeUnit.px,
                sizeXUnit = SizeUnit.px,
                sizeYUnit = SizeUnit.px,
                color, randomColor, borderColor, borderStyle = 'solid', borderWidth = [0, SizeUnit.px], ...restParams
            } = currentBrush.brushStyleParameters || {};

            dispatch(addChildren({
                id: parentId,
                divState: {
                    parameters: {
                        startPoint: [
                            [getValueChangeByUnit[sizeXUnit || SizeUnit.px](absoluteStartPoint[0], parentSize[0], rootSize), startXUnit || SizeUnit.px],
                            [getValueChangeByUnit[sizeYUnit || SizeUnit.px](absoluteStartPoint[1], parentSize[1], rootSize), startYUnit || SizeUnit.px],
                        ],
                        size: [
                            [getValueChangeByUnit[sizeXUnit || SizeUnit.px](absoluteSize[0], parentSize[0], rootSize), sizeXUnit || SizeUnit.px],
                            [getValueChangeByUnit[sizeYUnit || SizeUnit.px](absoluteSize[1], parentSize[1], rootSize), sizeYUnit || SizeUnit.px],
                        ],
                        angle: 0,
                        color: currentBrush.brushStyleParameters?.color || (currentBrush.brushStyleParameters?.randomColor && getRandomColor()) || '',
                        startXUnit,
                        startYUnit,
                        sizeXUnit,
                        sizeYUnit,
                        borderStyle,
                        borderWidth,
                        borderColor,
                        shadowInset: false,
                        shadowXYOffset: [[0, SizeUnit.px], [0, SizeUnit.px]],
                        shadowBlur: [0, SizeUnit.px],
                        shadowSpread: [0, SizeUnit.px],
                        shadowColor: color || (randomColor && getRandomColor()) || '',
                        ...restParams,
                    },
                    children: []
                }
            }));
        }

        setStartPoint(null);
        setSize(null);
    }, [startPoint, size, parentId, dragHandlerRef]);

    return (
        <DragHandler
            ref={dragHandlerRef}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            className={cn(styles.children, {
                [styles.isParentActivePath]: isParentActivePath,
                [styles.isParentActiveLeaf]: isParentActiveLeaf,
                [styles.isParentInactiveStart]: isParentInactiveStart,
            }, className)}
            angle={parentAngle}
            style={style}
        >
            {children}
            {startPoint && size && (
                <DivNew className={styles.newDiv} startPoint={startPoint} size={size}></DivNew>
            )}
        </DragHandler>
    );
}

export interface DivNewProps extends Omit<React.HTMLProps<HTMLDivElement>, 'size'> {
    startPoint: Vec,
    size: Vec
}

export function DivNew(props: DivNewProps) {
    const {
        startPoint,
        size,
        ...rest
    } = props;

    return (
        <div
            {...rest}
            style={{
                width: size[0] > 0 ? size[0] : -size[0],
                height: size[1] > 0 ? size[1] : -size[1],
                top: size[1] > 0 ? startPoint[1] : startPoint[1] + size[1],
                left: size[0] > 0 ? startPoint[0] : startPoint[0] + size[0],
            }}
        />
    );
}
