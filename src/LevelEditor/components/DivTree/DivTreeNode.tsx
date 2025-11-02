import styles from './styles.module.css';
import cn from 'classnames';
import { DivState } from "../../store/divTree/types";
import { CSSProperties, useCallback, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectActiveElementId, setActiveElement } from "../../store/activeElement";
import { getStyles } from "./configureStyles";
import { selectImages } from "../../store/assets";
import { useEditorSelector } from "../../store";
import { selectDivById } from "../../store/divTree";

export interface DivTreeNodeProps {
    id: string;
    className?: string;
    parentPath?: string;
    index?: number;
    hideChildren?: boolean;
    isRoot?: boolean;
}

export function DivTreeNode(props: DivTreeNodeProps) {

    const [isOpen, setIsOpen] = useState(true);
    const { isRoot, className, id, parentPath, index: nodeIndex, hideChildren } = props;

    const state = useEditorSelector(selectDivById(id))


    const path = `${parentPath ? (parentPath + '-') : ''}${nodeIndex !== undefined ? nodeIndex : ''}`;

    const activeElementId = useSelector(selectActiveElementId);
    const images = useSelector(selectImages);
    const isActiveLeaf = id === activeElementId;

    const dispatch = useDispatch();
    const handleNodeClick = useCallback(() => {
        dispatch(setActiveElement(id));
    }, [id]);
    const handleToggleIsOpen = useCallback(() => {
        setIsOpen(!isOpen);
    }, [isOpen]);

    const haveChildren = !!state?.children.length;


    const nodeStyles: CSSProperties = useMemo(() => {
        return state?.parameters ? getStyles(state?.parameters, images).main : {};
    }, [state, images]);
    return (
        <div className={cn(styles.divTreeNodeContainer, { [styles.isActiveLeaf]: isActiveLeaf }, className)}>
            {/*{path}*/}
            <div
                className={cn(styles.outlineBorder, { [styles.activeOutlineBorder]: isActiveLeaf })}>
                {/*{isActiveLeaf && <div className={styles.pointerText}>*/}

                {/*</div>}*/}
            </div>
            <div
                onClick={handleNodeClick}
                className={cn(styles.pointer, { [styles.activePointer]: isActiveLeaf })}>
                {/*{isActiveLeaf && <div className={styles.pointerText}>*/}

                {/*</div>}*/}

            </div>
            <div
                className={styles.divTreeNode}


            >
                <div className={styles.divTreeNodeName}>
                    {/*{path || 'root'}*/}
                    {isRoot ? 'r' : nodeIndex}
                    {/*{'_________'}*/}
                </div>

                <div  style={nodeStyles}>

                </div>
                {/*{haveChildren && !hideChildren && (<button onClick={handleToggleIsOpen}>{!isOpen ? '>' : '^'}</button>)}*/}

            </div>


            {haveChildren && (
                <div className={cn(styles.divChildren)}>
                    {!hideChildren ? (
                        state?.children.map((childrenId, childrenIndex) => {
                            return (
                                <DivTreeNode
                                    key={childrenIndex}
                                    hideChildren={!isOpen}
                                    index={childrenIndex}
                                    parentPath={path}
                                    id={childrenId}
                                />
                            );
                        })
                    ) : ('')}

                </div>
            )}


        </div>
    );
}

