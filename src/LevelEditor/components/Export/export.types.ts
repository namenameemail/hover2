import { Asset } from "../../store/currentProject/assets/types"
import { GameParams } from "../../store/currentProject/gameParams/types"
import { DivId, DivById } from "../../store/currentProject/tree/types"

export type RenderingData = {
    divById: DivById,
    rootId: DivId,

    images: Asset[],
    fonts: Asset[],

    gameParams: GameParams
}