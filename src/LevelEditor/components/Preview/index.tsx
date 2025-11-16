import React, { useCallback } from "react";
import { useEditorSelector } from "../../store";
import { selectActiveDivId, selectIdsPathById, selectTreeRootId } from "../../store/currentProject/tree";
import { ViewDiv } from "../ViewDiv";
import { selectEditorParams } from "../../store/currentProject/editorParams";
import { ViewProvider } from "./context/ViewContext";
import { DivRefProvider, useDivRefContext } from "./context/DivRefContext";
import { ReduxViewDataProvider } from "../ViewDiv/context/ReduxViewDataProvider";


export interface PreviewProps {

}


export function Preview(props: PreviewProps) {


    const activeElementId = useEditorSelector(selectActiveDivId);
    const activePath = useEditorSelector(selectIdsPathById(activeElementId as string));
    const rootId = useEditorSelector(selectTreeRootId);
    const editorParams = useEditorSelector(selectEditorParams);

    const { refService } = useDivRefContext();
    const getRootSize = useCallback(() => refService.current?.getDivSizeById(rootId) || [1, 1], [rootId]);

    return (
        <ReduxViewDataProvider>
            <ViewProvider getRootSize={getRootSize}>
                <ViewDiv
                    id={rootId}
                    isRoot
                    openActivePath={editorParams.openActivePath}
                    activePath={activePath}
                />
            </ViewProvider>
        </ReduxViewDataProvider>
    );
}
