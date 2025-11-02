import { AnyAction, createSlice, PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import {
    DivParameters,
    Div,
    Tree, DivId,
    SizeUnit,
    Vec2NumberUnit
} from "./types";
import { EditorState } from "../index";
import {
    addById, deleteById, getAllCollectableIds, getByIdWithParentAngle, getIdsPathById, getOrderPathById,
    updateById,
} from "../../utils/tree";
import { defaultDivStyleParameters } from "./consts";
import { v4 as uuid } from 'uuid';
import { selectActiveElementId, setActiveElement } from "../activeElement";
import undoable from "redux-undo";


const getInitialState = () => {
    const rootDivId = uuid();

    return {
        rootDivId,
        div: {
            [rootDivId]: {
                id: rootDivId,
                parameters: {
                    ...defaultDivStyleParameters,
                    startPoint: [[0, SizeUnit.pc], [0, SizeUnit.pc]] as Vec2NumberUnit,
                    size: [[100, SizeUnit.pc], [100, SizeUnit.pc]] as Vec2NumberUnit,
                    angle: 0,
                    color: 'white',
                    sizeXUnit: SizeUnit.pc,
                    sizeYUnit: SizeUnit.pc,
                    startXUnit: SizeUnit.pc,
                    startYUnit: SizeUnit.pc,
                },
                children: [],
            },
        },
    };
};

const initialState: Tree = getInitialState();

export const treeSlice = createSlice({
    name: 'tree',
    initialState,
    reducers: {
        updateDivParameters: (state: Tree, action: PayloadAction<{ divParams: DivParameters, id: string, nohistory?: boolean }>) => {
            const { id, divParams } = action.payload;
            state.div = updateById(state.div, id, (state: Div) => ({
                ...state,
                parameters: divParams
            }));
        },
        deleteDiv: (state: Tree, action: PayloadAction<{ id: string }>) => {
            if (action.payload.id) {
                state.div = deleteById(state.div, action.payload.id);
            }
        },
        addChildren: (state: Tree, action: PayloadAction<{ divState: Omit<Div, 'id'>, id: string }>) => {
            const { id, divState } = action.payload;
            state.div = addById(state.div, id, divState);
        },
        divUp: (state: Tree, action: PayloadAction<{ id: string }>) => {

            const { id } = action.payload;

            const parentId = state.div[id]?.parent;

            if (parentId) {

                state.div = updateById(state.div, parentId, (parentElement: Div) => {
                    const index = parentElement.children.findIndex(childId => childId === id);
                    if (index < parentElement.children.length - 1) {
                        const newChildren = [...parentElement.children];
                        const temp = newChildren[index + 1];
                        newChildren[index + 1] = newChildren[index];
                        newChildren[index] = temp;

                        return {
                            ...parentElement,
                            children: newChildren,
                        };
                    } else {
                        return parentElement;
                    }
                });
            }
        },
        divDown: (state: Tree, action: PayloadAction<{ id: string }>) => {

            const { id } = action.payload;

            const parentId = state.div[id]?.parent;

            if (parentId) {

                state.div = updateById(state.div, parentId, (parentElement: Div) => {
                    const index = parentElement.children.findIndex(childId => childId === id);
                    if (index > 0) {
                        const newChildren = [...parentElement.children];
                        const temp = newChildren[index - 1];
                        newChildren[index - 1] = newChildren[index];
                        newChildren[index] = temp;

                        return {
                            ...parentElement,
                            children: newChildren,
                        };
                    } else {
                        return parentElement;
                    }
                });
            }
        },
    },
});

export const selectTreeRootId = (state: EditorState): string => state.currentProject.tree.present.rootDivId;
export const selectTreeRoot = (state: EditorState): Div | undefined => state.currentProject.tree.present.div[state.currentProject.tree.present.rootDivId];
export const selectDivById = (id: string) => (state: EditorState): Div => {
    const div = state.currentProject.tree.present.div[id];

    if (!div) {
        throw new Error('div with id=' + id + ' not found');
    }

    return div;
};
export const selectParentDivById = (id: string) => (state: EditorState): Div | undefined => state.currentProject.tree.present.div[state.currentProject.tree.present.div[id]?.parent as string];
export const selectDivByIdWithParentAngle = (id: string) => (state: EditorState) => getByIdWithParentAngle(state.currentProject.tree.present.div, id);
export const selectCollectableIds = (state: EditorState) => getAllCollectableIds(state.currentProject.tree.present.div);
export const selectIdsPathById = (id: string) => (state: EditorState): DivId[] => getIdsPathById(state.currentProject.tree.present.div, id);
export const selectOrderPathById = (id: string) => (state: EditorState): string => getOrderPathById(state.currentProject.tree.present.div, id);

export const {
    updateDivParameters,
    addChildren,
} = treeSlice.actions;

export const deleteDiv = ({ id }: { id: string }): ThunkAction<void, EditorState, unknown, AnyAction> => (dispatch, getState) => {
    const beforeDeleteState = getState();
    const deletedElement = beforeDeleteState.currentProject.tree.present.div[id];

    if (!deletedElement) {
        throw new Error('element id=' + id + ' not found');
    }

    const parentId = deletedElement.parent;

    if (!parentId) {
        throw new Error('cant delete root element id=' + id);
    }

    const parentElement = beforeDeleteState.currentProject.tree.present.div[parentId];

    if (!parentElement) {
        throw new Error('parent of ' + id + ' (' + parentId + ') not found');
    }

    const childIndex = parentElement.children.indexOf(id);

    dispatch(treeSlice.actions.deleteDiv({ id }));

    const afterDeleteState = getState();
    const newParentElement = afterDeleteState.tree.present.div[parentId];

    if (!newParentElement) {
        throw new Error('parent of ' + id + ' (' + parentId + ') not found');
    }

    if (childIndex < newParentElement.children.length) {
        dispatch(setActiveElement(newParentElement.children[childIndex]));

    } else if (newParentElement.children.length) {
        dispatch(setActiveElement(newParentElement.children[newParentElement.children.length - 1]));

    } else {
        dispatch(setActiveElement(parentId));
    }
};

export const divUp = ({ id }: { id: string }): ThunkAction<void, EditorState, unknown, AnyAction> =>
    (dispatch, getState) => {

        dispatch(treeSlice.actions.divUp({ id }));
    };

export const divDown = ({ id }: { id: string }): ThunkAction<void, EditorState, unknown, AnyAction> =>
    (dispatch, getState) => {

        dispatch(treeSlice.actions.divDown({ id }));
    };

export const treeSliceUndoableReducer = undoable(treeSlice.reducer, {
    limit: 10,
    filter: action => !action.payload.nohistory
})