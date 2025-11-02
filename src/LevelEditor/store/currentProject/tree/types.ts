export type Vec = [number, number]

export enum SizeUnit {
    px = 'px',
    pc = '%',
    vw = 'vw',
    vh = 'vh',
    em = 'em',
}

export type NumberUnit = [number, SizeUnit]
export type Vec2NumberUnit = [NumberUnit, NumberUnit]
export type BgSize = [NumberUnit | 'cover' | 'contain' | 'auto', NumberUnit | 'auto' | undefined]


export type DivId = string;

export type Div = {
    id: DivId;
    parameters: DivParameters;
    children: DivId[];
    parent?: DivId;
}

export type DivById = Record<DivId, Div | undefined>

export interface Tree {
    div: DivById;
    rootDivId: DivId;
}

export enum ConditionType {
    oneOf = 'oneOf',
    every = 'every',
    no = 'no',
    path = 'path'
}

export type Condition = {
    type: ConditionType
    array: string
}

export enum InteractionEvent {
    mouseEnter = 'mouseEnter',
    mouseLeave = 'mouseLeave',
    click = 'click',
    doubleClick = 'doubleClick',
}

export type DivParameters = {
    startPoint: Vec2NumberUnit;
    size: Vec2NumberUnit;
    angle: number;

    // ---
    visibilityConditions?: Condition

    stopClickPropagation?: boolean

    openEvent?: InteractionEvent
    closeEvent?: InteractionEvent

    isCollectable?: boolean
    inventorySize?: Vec2NumberUnit
    collectEvent?: InteractionEvent

    isReceiver?: boolean
    receiveEvent?: InteractionEvent

    // only for brush settings
    sizeXUnit?: SizeUnit
    sizeYUnit?: SizeUnit
    startXUnit?: SizeUnit
    startYUnit?: SizeUnit


    isOpen?: boolean
    color?: string
    borderWidth?: NumberUnit
    borderRadius?: NumberUnit
    borderStyle?: string
    borderColor?: string
    zIndex?: number
    blendMode?: string
    text?: string
    textPosition?: Vec2NumberUnit
    fontSize?: NumberUnit
    font?: string
    fontStyle?: string
    fontWeight?: string
    textColour?: string
    shadowXYOffset?: Vec2NumberUnit
    shadowSpread?: NumberUnit
    shadowBlur?: NumberUnit
    shadowColor?: string
    shadowInset?: boolean
    textShadowXYOffset?: Vec2NumberUnit
    textShadowBlur?: NumberUnit
    textShadowColor?: string

    backgroundImageName?: string
    backgroundRepeat?: string
    backgroundPosition?: string
    backgroundSize?: string
}


export type DivStyleParameters = Omit<DivParameters, 'startPoint' | 'size' | 'angle'>