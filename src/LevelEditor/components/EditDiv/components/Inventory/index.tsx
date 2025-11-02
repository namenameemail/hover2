import styles from './styles.module.css';
import cn from 'classnames';
import { useSelector } from "react-redux";
import { DivTreeNode } from "../../DivTree/DivTreeNode";
import { selectCollectableIds, selectDivTreeRootId, selectInventoryParameters } from "../../../store/divTree";
import React, { useCallback, useRef } from "react";
import { EditDiv } from "../index";
import { DivState, ElementId, SizeUnit, Vec } from "../../../store/divTree/types";
import { useEditorDispatch, useEditorSelector } from "../../../store";
import { getDivSizeById } from "../refService";

export interface InventoryProps {
    className?: string;
    activePath: ElementId[]
}

export function Inventory(props: InventoryProps) {

    const rootId = useEditorSelector(selectDivTreeRootId);
    const getRootSize = getDivSizeById(rootId)

    const dispatch = useEditorDispatch();
    const collectableIds = useSelector(selectCollectableIds);
    const inventoryParameters = useSelector(selectInventoryParameters);

    const { className, activePath } = props;

    const divRef = useRef<HTMLDivElement | null>(null);

    console.log(collectableIds);

    // const handleChildrenDivChange = useCallback((path: string, index: number, divState: DivState) => {
    //     dispatch(updateDiv({ path, divState }));
    // }, []);

    const getInventorySize = useCallback(() => {
        const rootSize: Vec = getRootSize();

        // const { borderWidth: parentBorderWidth = [0, SizeUnit.px] } = inventoryParameters;
        const parentSize: Vec = divRef?.current
            ? [divRef.current.offsetWidth, divRef.current.offsetHeight]
            : rootSize; // ?

        return parentSize;
    }, [divRef]);


    return (
        <div ref={divRef} className={cn(styles.inventory, className)}>
            {collectableIds.map((id, childIndex) => {
                return (
                    <EditDiv
                        activePath={activePath}
                        isInventoryItem
                        key={childIndex}
                        id={id}
                        parentAngle={0}
                        isParentActivePath={false}
                        isGrandParentActivePath={false}
                        getParentSize={getInventorySize}
                    />
                );
            })}
        </div>
    );
}

