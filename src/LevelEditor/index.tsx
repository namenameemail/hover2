import styles from './styles.module.css';
import { useKeydown } from 'bbuutoonnss';
import React, { CSSProperties, useMemo } from "react";
import { EditDiv } from "./components/EditDiv";
import { Provider as StoreProvider, useDispatch, useSelector } from 'react-redux';
import { store, useEditorDispatch, useEditorSelector } from './store';
import { deleteDiv, divDown, divUp, selectDivTreeRoot, selectDivTreeRootId, selectIdsPathById } from "./store/divTree";
import { selectGameParams, setGameParams } from "./store/gameParams";
import { BorderParams, GameParams, Layout } from "./store/gameParams/types";
import { BlurEnterNumberInputFor, BlurEnterTextInputFor, CheckboxFor, For, ObjectFor, SelectDropFor } from "../For";
import cn from "classnames";
import { EditorParams } from "./store/editorParams/types";
import { selectEditorParams, setEditorParams } from "./store/editorParams";
import { DivTree } from "./components/DivTree";
import { ViewDiv } from "./components/ViewDiv";
import { useHotkeys } from '@mantine/hooks';
import { ActionCreators } from "redux-undo";
import { ImageBrowser } from "./components/ImageBrowser";
import { Brushes } from "./components/Brushes";
import { DivForm } from "./components/DivForm/DivForm";
import { ActiveDivFormContainer } from "./components/ActiveDivFormContainer";
import { FontBrowser } from "./components/FontBrowser";
import { Export } from "./components/Export";
import { getDivSizeById } from "./components/EditDiv/refService";
import { selectActiveElementId } from "./store/activeElement";
import { getIdsPathById } from "./utils/tree";

export interface LevelEditorProps {

}

export const LevelEditor = (function (LevelEditor: React.ComponentType<LevelEditorProps>) {
    return (props: LevelEditorProps) => (
        <StoreProvider store={store}>
            <LevelEditor {...props}/>
        </StoreProvider>
    );
})(function (props: LevelEditorProps) {

    const activeElementId = useEditorSelector(selectActiveElementId);
    const activePath = useEditorSelector(selectIdsPathById(activeElementId as string));
    const rootId = useEditorSelector(selectDivTreeRootId);
    const root = useEditorSelector(selectDivTreeRoot);
    const gameParams = useEditorSelector(selectGameParams);
    const editorParams = useEditorSelector(selectEditorParams);
    const dispatch = useEditorDispatch();

    // console.log(activePath);

    useHotkeys([
        ['mod+S', () => console.log('save')],
        ['mod+X', () => console.log('cut')],
        ['mod+V', () => console.log('paste')],
        ['mod+C', () => console.log('copy')],
        ['I', () => dispatch(setEditorParams({ ...editorParams, showInactivePath: !editorParams.showInactivePath }))],
        ['P', () => dispatch(setEditorParams({ ...editorParams, view: !editorParams.view }))],
        ['O', () => dispatch(setEditorParams({ ...editorParams, openActivePath: !editorParams.openActivePath }))],
        ['ArrowUp', () => activeElementId && dispatch(divUp({ id: activeElementId }))],
        ['ArrowDown', () => activeElementId && dispatch(divDown({ id: activeElementId }))],
        ['mod+Z', () => dispatch(ActionCreators.undo())],
        ['mod+shift+Z', () => dispatch(ActionCreators.redo())],
        ['Backspace', () => activeElementId && dispatch(deleteDiv({ id: activeElementId }))],
    ]);

    return (
        <div
            className={cn(styles.levelEditor)}
            // style={backgroundStyle}
        >


            <div className={styles.firstRow}>
                <div className={styles.firstRowLeft}>

                    <div className={styles.block}>
                        <For<EditorParams>
                            className={styles.gameParamsForm}
                            value={editorParams}
                            onChange={(value: EditorParams) => dispatch(setEditorParams(value))}
                        >
                            <CheckboxFor name="showInactivePath" text="show inactive path [i]"></CheckboxFor>

                            <BlurEnterNumberInputFor className={styles.opacity} name="inactivePathOpacity"
                                                     placeholder={'inactive path opacity'}
                                                     title={'inactive path opacity'}></BlurEnterNumberInputFor>


                        </For>
                    </div>
                    <div className={styles.block}>
                        <For<EditorParams>
                            className={styles.gameParamsForm}
                            value={editorParams}
                            onChange={(value: EditorParams) => dispatch(setEditorParams(value))}
                        >
                            <CheckboxFor name="view" text={'preview [p]'}></CheckboxFor>
                            <CheckboxFor name="openActivePath" text="open active path [o]"></CheckboxFor>
                        </For>
                    </div>
                    <div className={styles.block}>
                        <ImageBrowser/>
                        <FontBrowser/>
                    </div>
                    <div className={styles.block}>
                        <Export/>
                    </div>
                </div>
                <div className={styles.firstRowRight}>
                    <Brushes/>
                </div>


            </div>
            <div className={styles.secondRow}>
                <div className={styles.editorViewport}>
                    <EditDiv
                        id={rootId}
                        className={cn({ [styles.hidden]: editorParams.view })} isRoot
                        getParentSize={getDivSizeById(rootId)}
                        activePath={activePath}
                    />

                    {editorParams.view && (
                        <div className={styles.view}>
                            <ViewDiv openActivePath={editorParams.openActivePath} isRoot id={rootId}/>
                        </div>
                    )}

                </div>
                <div className={styles.rightColumn}>

                    <DivForm className={styles.divForm} id={activeElementId || rootId}/>
                    <DivTree className={styles.divTree}/>
                </div>

                <ActiveDivFormContainer/>
            </div>


            {/*<div className={styles.leftBottom}>*/}
            {/*</div>*/}
            {/*<div className={styles.rightBottom}>*/}
            {/*</div>*/}
        </div>
    );
});
