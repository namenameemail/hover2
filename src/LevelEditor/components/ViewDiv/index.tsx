import React, { CSSProperties, useCallback, useEffect, useMemo, useState } from "react";
import { DivState, Vec } from "../../store/divTree/types";
import { DivHover } from "../../../DivHover/DivHover";
import { getStyles, DivStyles } from "./configureStyles";
import { useEditorSelector } from "../../store";
import { selectImages } from "../../store/assets";
import { refService } from "../EditDiv/refService";
import { selectActiveElementId } from "../../store/activeElement";
import { selectDivById } from "../../store/divTree";


export interface ViewDivProps {
    id: string;
    path?: string;
    isRoot?: boolean;
    openActivePath?: boolean;
    onClick?: () => void;
}

export function ViewDiv(props: ViewDivProps) {
    const {
        id,
        isRoot,
        path = '',
        openActivePath,
    } = props;


    console.log(3)
    const state = useEditorSelector(selectDivById(id));

    const { parameters, children } = state;

    const images = useEditorSelector(selectImages);
    const activeElementId = useEditorSelector(selectActiveElementId);

    const isActiveLeaf = id === activeElementId;
    // todo открытие текущего
    // const isActivePath = isRoot
    //     ? true
    //     : (!path || (path.length <= activePath.length && (activePath.startsWith(path))));

    const [divStyles, setDivStyles] = useState<DivStyles | null>(null);

    const resizeHandler = useCallback(() => {
        const rootSize: Vec = [refService.refs['']?.ref.current?.offsetWidth || 0, refService.refs['']?.ref.current?.offsetHeight || 0];
        setDivStyles(getStyles(state.parameters, true, images, rootSize, isRoot));
    }, [state.parameters, images, isRoot]);

    useEffect(() => {
        resizeHandler();
        window.addEventListener('resize', resizeHandler);
        return () => {
            window.removeEventListener('resize', resizeHandler);
        };
    }, [resizeHandler]);

    const style = useMemo(() => {
        return {
            ...(isRoot ? ({
                position: 'relative',
            }) : ({
                position: 'absolute',
            })),
            ...divStyles?.main,
        } as CSSProperties;
    }, [divStyles, isRoot]);


    return (
        <DivHover
            // open={(openActivePath ? isActivePath : false) || parameters.isOpen}
            open={parameters.isOpen}
            style={style}
            openEvent={parameters.openEvent}
            closeEvent={parameters.closeEvent}
            collectEvent={parameters.collectEvent}
            stopClickPropagation={parameters.stopClickPropagation}
            path={path}
        >
            <div
                style={divStyles?.text}
            >
                {parameters.text}
            </div>
            {children.map((childId, childIndex) => {
                return (
                    <ViewDiv
                        openActivePath={openActivePath}
                        key={childIndex}
                        id={childId}
                        path={path ? `${path}-${childIndex}` : `${childIndex}`}
                    />
                );
            })}
        </DivHover>
    );
}
