import { v4 as uuid } from "uuid";
import { defaultDivStyleParameters } from "./consts";
import { SizeUnit, Vec2NumberUnit } from "./types";

export const getInitialTreeState = () => {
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
