import cn from 'classnames';
import { DivParameters, SizeUnit, Vec } from "../../store/divTree/types";
import {
    BlurEnterNumberInputFor,
    BlurEnterTextInputFor,
    CheckboxFor,
    For,
    NumberDragPointerLockFor,
} from "../../../For";
import { SelectArrayFor } from "../../../For/components/SelectArrayFor";
import { blendModes, borderTypes, interactionEvent, sizeUnits } from "../../const";
import React, { useCallback } from "react";
import {
    deleteDiv,
    divDown,
    divUp, selectDivByIdWithParentAngle,
    selectDivTreeRootId, selectOrderPathById, selectParentDivById,
    updateDivParameters
} from "../../store/divTree";
import { useEditorDispatch, useEditorSelector } from "../../store";
import { getDivSizeById, refService } from "../EditDiv/refService";
import { ImageSelectFor } from "../ImageSelect";
import { FontSelectFor } from "../FontSelect";
import styles from './styles.module.css';
import { NumberUnitDragPLInputFor } from "../../../For/components/NumberUnitDragPLInputFor";
import { Vec2NumberUnitInputDragFor } from "../../../inputs/Vec2NumberUnitInputDrag";

export interface DivFormProps {
    className?: string;
    id: string;

}

const allUnits = Object.values(SizeUnit);
const pxUnit = [SizeUnit.px];
const shadowUnits = [SizeUnit.px, SizeUnit.vw, SizeUnit.vh];

export function DivForm(props: DivFormProps) {

    const { className, id } = props;

    const rootId = useEditorSelector(selectDivTreeRootId);
    const getRootSize = getDivSizeById(rootId)

    const parentDiv = useEditorSelector(selectParentDivById(id));

    const { div: state, parentAngle } = useEditorSelector(selectDivByIdWithParentAngle(id));

    const path = useEditorSelector(selectOrderPathById(id))

    const parameters = state?.parameters || {} as DivParameters;
    const { ref: parentDivRef } = refService.refs[state?.parent as string] || {};
    const { ref: currentDivRef } = refService.refs[state?.id as string] || {};

    const dispatch = useEditorDispatch();

    const handleDivParamsChange = useCallback((divParams: DivParameters, name?: string, isIntermediate?: boolean) => {
        dispatch(updateDivParameters({ id, divParams, nohistory: isIntermediate }));
    }, [id, parameters]);


    const getParentSize = useCallback(() => {
        const rootSize: Vec = getRootSize()

        const { borderWidth: parentBorderWidth = [0, SizeUnit.px] } = parentDiv?.parameters || {};
        const parentSize: Vec = parentDivRef?.current
            ? [parentDivRef.current.offsetWidth - 2 * parentBorderWidth[0], parentDivRef.current.offsetHeight - 2 * parentBorderWidth[0]]
            : rootSize;

        return parentSize
    }, [parentDiv, parentDivRef]);

    const getCurrentSize = useCallback(() => {
        const rootSize: Vec = getRootSize()

        const { borderWidth: parentBorderWidth = [0, SizeUnit.px] } = parameters || {};
        const currentSize: Vec = currentDivRef?.current
            ? [currentDivRef.current.offsetWidth - 2 * parentBorderWidth[0], currentDivRef.current.offsetHeight - 2 * parentBorderWidth[0]]
            : rootSize;

        return currentSize
    }, [parameters, currentDivRef]);

    const handleDelete = useCallback(() => {
        dispatch(deleteDiv({ id }));
    }, [id]);
    const handleUp = useCallback(() => {
        dispatch(divUp({ id }));
    }, [id]);
    const handleDown = useCallback(() => {
        dispatch(divDown({ id }));
    }, [id]);


    const isRoot = !state?.parent;
    return (
        <For<DivParameters>
            className={cn(className, styles.divForm)}
            value={parameters}
            onChange={handleDivParamsChange}
        >
            <div className={styles.path}>
                {/*path*/}
                {path}
            </div>
            <CheckboxFor className={styles.checkbox} name={'isOpen'} text={'open'}/>
            <CheckboxFor className={styles.checkbox} name={'stopClickPropagation'} text={'stopClickPropagation'}/>


            {!parameters.isOpen && (<>
                <SelectArrayFor name={'openEvent'} options={interactionEvent} title={'open event'}/>
                <SelectArrayFor name={'closeEvent'} options={interactionEvent} title={'close event'}/>
            </>)}

            <CheckboxFor className={styles.checkbox} name={'isCollectable'} text={' collectable'}/>
            {parameters.isCollectable && (<>
                <SelectArrayFor name={'collectEvent'} options={interactionEvent} title={'collect event'}/>
                <Vec2NumberUnitInputDragFor
                    angle={parentAngle}
                    units={allUnits}
                    autoResetUnitTo={SizeUnit.px}
                    name={'inventorySize'}
                    text={'inventorySize'}
                    getRootSize={getRootSize}
                    getParentSize={getParentSize}
                    separator={' '}
                />
            </>)}
            <CheckboxFor className={styles.checkbox} name={'isReceiver'} text={' receiver'}/>

            {!isRoot && (<>

                <Vec2NumberUnitInputDragFor
                    angle={parentAngle}
                    units={allUnits}
                    autoResetUnitTo={SizeUnit.px}
                    name={'startPoint'}
                    text={'start point'}
                    getRootSize={getRootSize}
                    getParentSize={getParentSize}
                    separator={' '}
                />

                <Vec2NumberUnitInputDragFor
                    angle={parentAngle}
                    units={allUnits}
                    autoResetUnitTo={SizeUnit.px}
                    name={'size'}
                    text={'size'}
                    getRootSize={getRootSize}
                    getParentSize={getParentSize}
                    separator={' '}
                />

                <NumberDragPointerLockFor name={'angle'} min={0}>
                    <BlurEnterNumberInputFor name={'angle'} title={'angle'}
                                             placeholder={'angle'}></BlurEnterNumberInputFor>
                </NumberDragPointerLockFor>


            </>)}

            <SelectArrayFor name={'blendMode'} options={blendModes} title={'blend mode'}></SelectArrayFor>

            <div className={styles.header}>background</div>
            <BlurEnterTextInputFor name={'color'} title={'background color'}
                                   placeholder={'background color'}></BlurEnterTextInputFor>
            <BlurEnterTextInputFor name={'backgroundPosition'} title={'background position'}
                                   placeholder={'background position'}></BlurEnterTextInputFor>
            <BlurEnterTextInputFor name={'backgroundRepeat'} title={'background repeat'}
                                   placeholder={'background repeat'}></BlurEnterTextInputFor>
            <BlurEnterTextInputFor name={'backgroundSize'} title={'background size'}
                                   placeholder={'background size'}></BlurEnterTextInputFor>
            <ImageSelectFor name={'backgroundImageName'} placeholder={'background image'} title={'background image'}/>


            {!isRoot && (<>
                <div className={styles.header}>border</div>
                <NumberUnitDragPLInputFor
                    units={pxUnit}
                    name={'borderWidth'}
                    min={0}
                    text={'border width'}
                    autoResetUnitTo={SizeUnit.px}
                />
                <NumberUnitDragPLInputFor
                    units={allUnits}
                    min={0}
                    name={'borderRadius'}
                    text={'border radius'}
                    autoResetUnitTo={SizeUnit.px}
                />

                <SelectArrayFor name={'borderStyle'} options={borderTypes} title={'border style'}></SelectArrayFor>
                <BlurEnterTextInputFor name={'borderColor'} placeholder={'border color'}
                                       title={'border color'}></BlurEnterTextInputFor>

            </>)}

            <div className={styles.header}>shadow</div>
            <CheckboxFor className={styles.checkbox} name={'shadowInset'} text={'inset'}/>


            <Vec2NumberUnitInputDragFor
                angle={parentAngle + parameters.angle}
                units={shadowUnits}
                // autoResetUnitTo={SizeUnit.px}
                name={'shadowXYOffset'}
                title={'shadow offset'}
                placeholder={'shadow offset'}
                getRootSize={getRootSize}
                getParentSize={getCurrentSize}
                separator={' '}
            />

            <NumberUnitDragPLInputFor
                units={shadowUnits}
                name={'shadowBlur'}
                text={'shadow blur'}
                autoResetUnitTo={SizeUnit.px}
            />
            <NumberUnitDragPLInputFor
                units={shadowUnits}
                name={'shadowSpread'}
                text={'shadow spread'}
                autoResetUnitTo={SizeUnit.px}
            />

            <BlurEnterTextInputFor name={'shadowColor'} placeholder={'shadow color'}
                                   title={'shadow color'}></BlurEnterTextInputFor>


            <div className={styles.header}>text</div>
            <BlurEnterTextInputFor name={'text'} placeholder={'text'}
                                   title={'text'}/>

            <Vec2NumberUnitInputDragFor
                angle={parentAngle + parameters.angle}
                units={allUnits}
                // autoResetUnitTo={SizeUnit.px}
                name={'textPosition'}
                title={'text position'}
                placeholder={'text position'}
                getRootSize={getRootSize}
                getParentSize={getCurrentSize}
                separator={' '}
            />
            <NumberUnitDragPLInputFor
                units={allUnits}
                name={'fontSize'}
                text={'font size'}
                autoResetUnitTo={SizeUnit.px}
            />

            <FontSelectFor className={styles.fontSelector} name={'font'} title={'font'} placeholder={'font'}/>
            <BlurEnterTextInputFor
                name={'textColour'} placeholder={'text color'} title={'text color'}/>


            <div className={styles.header}>text shadow</div>

            <Vec2NumberUnitInputDragFor
                angle={parentAngle + parameters.angle}
                units={shadowUnits}
                // autoResetUnitTo={SizeUnit.px}
                name={'textShadowXYOffset'}
                title={'text shadow offset'}
                placeholder={'text shadow offset'}
                getRootSize={getRootSize}
                getParentSize={getCurrentSize}
                separator={' '}
            />
            <NumberUnitDragPLInputFor
                units={shadowUnits}
                name={'textShadowBlur'}
                min={0}
                placeholder={'text shadow blur'}
                title={'text shadow blur'}
                autoResetUnitTo={SizeUnit.px}
            />



            <BlurEnterTextInputFor
                name={'textShadowColor'}
                placeholder={'text shadow color'}
                title={'text shadow color'}
            ></BlurEnterTextInputFor>

            {!isRoot && (
                <div className={styles.buttons}>
                    <button onClick={handleDelete}>delete</button>
                    <button onClick={handleDown}>down</button>
                    <button onClick={handleUp}>up</button>
                </div>
            )}

        </For>
    );
}

