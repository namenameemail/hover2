import { AnyAction, createSlice, PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { AppState } from "../types";
import { ProjectById, Projects, Project } from "./types";
import { v4 as uuid } from 'uuid';
import { setRegime } from "../currentProject/currentRegime";
import { getEmptyProject } from "./helpers";
import { setCurrentProjectId } from "../currentProjectId";
import { setTreeState, setActiveDiv } from "../currentProject/tree";
import { setAssetsState, updateAllAssets } from "../currentProject/assets";
import { projectsStore } from "../../services/db/stores/projects";
import { fontsStore, imagesStore } from "../../services/db/stores/assets";
import { PROJECT_VERSION } from "./version";
import { migrateProject } from "./migrateProject";

const initialState: Projects = {
    project: {},
    isProjectManagerOpen: true,
    persistError: null,
};

function persistErrorMessage(error: unknown) {
    if (error instanceof Error && error.message) {
        return error.message;
    }

    return 'failed';
}

export const projectManagerSlice = createSlice({
    name: 'projectsManager',
    initialState,
    reducers: {
        setProjects: (state: Projects, action: PayloadAction<ProjectById>) => {
            state.project = action.payload;
        },
        setProjectManagerOpen: (state: Projects, action: PayloadAction<boolean>) => {
            state.isProjectManagerOpen = action.payload;
        },
        setPersistError: (state: Projects, action: PayloadAction<string | null>) => {
            state.persistError = action.payload;
        },
        addProject: (state: Projects, action: PayloadAction<Project>) => {
            return {
                ...state,
                project: {
                    ...state.project,
                    [action.payload.id]: action.payload
                }
            };
        },
        removeProject: (state: Projects, action: PayloadAction<string>) => {
            const { [action.payload]: deleted, ...project } = state.project;
            return {
                ...state,
                project,
            };
        },
    },
});

export const {
    // addProject,
    // removeProject,
    setProjects,
    setProjectManagerOpen,
    setPersistError,
} = projectManagerSlice.actions;

export const selectProjects = (state: AppState) => state.projects.project;
export const selectIsProjectManagerOpen = (state: AppState) => state.projects.isProjectManagerOpen;
export const selectPersistError = (state: AppState) => state.projects.persistError;

export const loadProjectsFromDb = (): ThunkAction<void, AppState, unknown, AnyAction> =>
    async (dispatch, getState) => {

        try {
            const projects = await projectsStore.getAll();

            dispatch(projectManagerSlice.actions.setProjects(
                projects.reduce((res, project) => {
                    const migrated = migrateProject(project);
                    return {
                        ...res,
                        [migrated.id]: migrated,
                    };
                }, {})
            ));
            dispatch(setPersistError(null));
        } catch (error) {
            dispatch(setPersistError(persistErrorMessage(error)));
        }
    };

export const addEmptyProject = ({ name }: { name: string }): ThunkAction<void, AppState, unknown, AnyAction> =>
    async (dispatch, getState) => {

        try {
            const newProject: Project = {
                id: uuid(),
                name,
                ...getEmptyProject(),
            };

            await projectsStore.put(newProject);
            await dispatch(loadProjectsFromDb());
        } catch (error) {
            dispatch(setPersistError(persistErrorMessage(error)));
        }

    };

export const removeProject = (id: string): ThunkAction<void, AppState, unknown, AnyAction> =>
    async (dispatch, getState) => {

        const projectToDelete = getState().projects.project[id];

        if (!projectToDelete) {
            return;
        }

        try {

            await Promise.all(projectToDelete.assets.images.map((imageAsset) => imagesStore.remove(imageAsset.id)))
            await Promise.all(projectToDelete.assets.fonts.map((fontAsset) => fontsStore.remove(fontAsset.id)))

            await projectsStore.remove(id);
            dispatch(projectManagerSlice.actions.removeProject(id));
            dispatch(setPersistError(null));
        } catch (error) {
            dispatch(setPersistError(persistErrorMessage(error)));
        }
    };

export const openProject = (id: string): ThunkAction<void, AppState, unknown, AnyAction> =>
    (dispatch, getState) => {
        const project = getState().projects.project[id];

        if (!project) {
            return;
        }

        dispatch(setProjectManagerOpen(false));

        dispatch(setCurrentProjectId(id));
        dispatch(setRegime(project.currentRegime));
        dispatch(setTreeState(project.tree));
        dispatch(setAssetsState(project.assets));
        dispatch(updateAllAssets());
    };

export const saveCurrentProject = (): ThunkAction<void, AppState, unknown, AnyAction> => async (dispatch, getState) => {
    const state = getState();

    const { currentProjectId, currentProject, projects } = state;

    if (!currentProjectId) {
        return;
    }

    const listedProject = projects.project[currentProjectId];

    if (!listedProject) {
        dispatch(setPersistError('project is not in the list'));
        return;
    }

    const projectToSave: Project = {
        version: PROJECT_VERSION,
        updatedAt: Date.now(),

        id: currentProjectId,
        name: listedProject.name,
        createdAt: listedProject.createdAt,

        tree: currentProject.tree.present,
        assets: currentProject.assets,
        editorParams: currentProject.editorParams,
        currentRegime: currentProject.currentRegime,
    };

    try {
        await projectsStore.put(projectToSave);
        await dispatch(loadProjectsFromDb());
    } catch (error) {
        dispatch(setPersistError(persistErrorMessage(error)));
    }

};