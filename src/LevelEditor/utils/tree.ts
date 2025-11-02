import { DivState, ElementId, Elements } from "../store/divTree/types";
import { v4 as uuid } from 'uuid';

export const updateById = (elements: Elements, id: string, update: (state: DivState) => DivState) => {
    return {
        ...elements,
        [id]: elements[id] ? update(elements[id] as DivState) : elements[id]
    };
};

export const deleteById = (elements: Elements, id: string) => {

    const iteration = (elements: Elements, id: ElementId): Elements => {
        const {[id]: deletedElement, ...newElements} = elements;


        const parentElementId = deletedElement?.parent as string;
        const parentElement = newElements[parentElementId];

        if (parentElement) {
            newElements[parentElementId] = {
                ...parentElement,
                children: parentElement.children.filter((childId) => childId !== id)
            }
        }


        if (deletedElement) {

            return deletedElement.children.reduce((elements, childId) => iteration(elements, childId), newElements);
        }

        return newElements
    };



    return iteration(elements, id);
};


export const addById = (elements: Elements, targetId: ElementId, state: Omit<DivState, 'id' | 'parent'>): Elements => {

    const newElementId = uuid();

    if (elements[targetId]) {
        const targetElement = elements[targetId] as DivState;
        return {
            ...elements,
            [newElementId]: {
                ...state,
                id: newElementId,
                parent: targetId
            },
            [targetId]: {
                ...targetElement,
                children: [
                    ...targetElement.children,
                    newElementId,
                ]
            }
        };
    } else {
        return elements;
    }
};

export const getAllCollectableIds = (elements: Elements): ElementId[] => {

    return Object.entries(elements)
        .filter(([elementId, element]) => element?.parameters.isCollectable)
        .map(([elementId, element]) => elementId);
};


export const getIdsPathById = (elements: Elements, id?: string): ElementId[] => {
    if (!id) return [];

    let currentElement = elements[id as string];
    const ids = [id];

    while (currentElement?.parent) {
        const parentElement = elements[currentElement.parent];
        const parentElementId = parentElement?.id;
        parentElementId && ids.push(parentElementId);
        currentElement = parentElement;
    }

    return ids;
};

export const getOrderPathById = (elements: Elements, id?: string): string => {
    if (!id) return '';

    let currentElement = elements[id as string];
    const path: string[] = [];

    while (currentElement?.parent) {
        const parentElement = elements[currentElement.parent];

        if (parentElement) {
            const index = parentElement.children.indexOf(currentElement.id)

            index !== -1 && path.unshift(index.toString());

        }

        currentElement = parentElement;

    }
    path.unshift('r')

    return path.join('-');
};

export const getByIdWithParentAngle = (elements: Elements, id: ElementId): {
    div: DivState | undefined
    parentAngle: number
} => {

    let parentAngle = 0;
    let currentElement = elements[id];
    while (currentElement?.parent) {
        const parentElement = elements[currentElement.parent];
        parentAngle += parentElement?.parameters.angle || 0;
        currentElement = parentElement;
    }

    return { div: elements[id], parentAngle };
};