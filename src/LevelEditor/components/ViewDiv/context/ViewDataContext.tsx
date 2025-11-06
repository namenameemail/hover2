import React, { createContext, useContext } from 'react'
import { Div, DivId } from '../../../store/currentProject/tree/types'
import { Asset } from '../../../store/currentProject/assets/types'

export interface ViewDataContextValue {
    rootId: string
    images: Asset[]
    fonts: Asset[]
    getDivById: (id: string) => Div
    getIdsPathById: (id: string) => DivId[]
    getImagePath: (image: Asset) => string
}

const ViewDataContext = createContext<ViewDataContextValue | null>(null)

export function useViewData(): ViewDataContextValue {
    const context = useContext(ViewDataContext)
    if (!context) {
        throw new Error('useViewData must be used within ViewDataProvider')
    }
    return context
}

export const ViewDataProvider = ViewDataContext.Provider

