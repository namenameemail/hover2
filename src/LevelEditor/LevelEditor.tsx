import React from "react";
import { Provider as StoreProvider } from "react-redux";
import { store } from "./store";
import { EditorRegimeLayout } from "./EditorRegimeLayout";
import { ProjectManager } from "./components/ProjectManager";
import { PersistError } from "./components/PersistError";
import { DivRefProvider } from "./components/Preview/context/DivRefContext";

export interface LevelEditorProps { }

export const LevelEditor = (props: LevelEditorProps) => (
    <DivRefProvider>
        <StoreProvider store={store}>

            <EditorRegimeLayout />

            <ProjectManager />
            <PersistError />
        </StoreProvider>
    </DivRefProvider>
);