import React, { useMemo } from 'react'
import { ViewDataProvider, ViewDataContextValue } from './ViewDataContext'
import { useEditorSelector } from '../../../store'
import { selectTreeRootId, selectDivById, selectIdsPathById } from '../../../store/currentProject/tree'
import { selectImages, selectFonts } from '../../../store/currentProject/assets'
import { AppState } from '../../../store/types'
import { store } from '../../../store'
import { Asset } from '../../../store/currentProject/assets/types'

export function ReduxViewDataProvider({ children }: { children: React.ReactNode }) {
    const rootId = useEditorSelector(selectTreeRootId)
    const images = useEditorSelector(selectImages)
    const fonts = useEditorSelector(selectFonts)

    const value: ViewDataContextValue = useMemo(() => ({
        rootId,
        images,
        fonts,
        getDivById: (id: string) => {
            const state = store.getState() as AppState
            return selectDivById(id)(state)
        },
        getIdsPathById: (id: string) => {
            const state = store.getState() as AppState
            return selectIdsPathById(id)(state)
        },
        getImagePath: (image: Asset) => image.objectUrl
    }), [rootId, images, fonts])

    return <ViewDataProvider value={value}>{children}</ViewDataProvider>
}

