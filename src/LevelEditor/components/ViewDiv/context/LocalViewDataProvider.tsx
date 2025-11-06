import React, { useMemo } from 'react'
import { ViewDataProvider, ViewDataContextValue } from './ViewDataContext'
import { RenderingData } from '../../Export/export.types'
import { Div, DivById } from '../../../store/currentProject/tree/types'
import { getIdsPathById } from '../../../utils/tree'
import { Asset } from '../../../store/currentProject/assets/types'

export interface LocalViewDataProviderProps {
    children: React.ReactNode
    data: RenderingData
}

export function LocalViewDataProvider({ children, data }: LocalViewDataProviderProps) {
    const { rootId, images, fonts, divById } = data

    const value: ViewDataContextValue = useMemo(() => ({
        rootId,
        images,
        fonts,
        getDivById: (id: string) => {
            const div = divById[id]
            if (!div) {
                throw new Error('div with id=' + id + ' not found')
            }
            return div
        },
        getIdsPathById: (id: string) => {
            return getIdsPathById(divById, id)
        },
        getImagePath: (image: Asset) => `images/${image.name}`
    }), [rootId, images, fonts, divById])


    return <ViewDataProvider value={value}>{children}</ViewDataProvider>
}

