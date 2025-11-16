import { Project } from "./types";
import { getInitialTreeState } from "../currentProject/tree/helpers/getInitialTreeState";
import { Regime } from "../currentProject/currentRegime";
import { PROJECT_VERSION } from "./version";

export const getEmptyProject: () => Omit<Project, 'id' | 'name'> = () => ({
    version: PROJECT_VERSION,
    updatedAt: Date.now(),
    createdAt: Date.now(),
    tree: {
        ...getInitialTreeState()
    },
    templates: {
        template: {}
    },
    assets: {
        images: [],
        fonts: []
    },
    editorParams: {
        showInactivePath: false,
        inactivePathOpacity: 0,
        view: false,
        openActivePath: true,
    },
    activeElement: '',
    currentRegime: Regime.Tree
})