import React, { useMemo } from 'react'
import { ViewDataProvider, ViewDataContextValue } from './ViewDataContext'
import { useEditorSelector } from '../../../store'
import { selectTreeRootId, selectDivByIdMap } from '../../../store/currentProject/tree'
import { selectImages, selectFonts } from '../../../store/currentProject/assets'
import { getIdsPathById } from '../../../utils/tree'
import { Asset } from '../../../store/currentProject/assets/types'

export function ReduxViewDataProvider({ children }: { children: React.ReactNode }) {
    const rootId = useEditorSelector(selectTreeRootId)
    const divById = useEditorSelector(selectDivByIdMap)
    const images = useEditorSelector(selectImages)
    const fonts = useEditorSelector(selectFonts)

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
        getIdsPathById: (id: string) => getIdsPathById(divById, id),
        getImagePath: (image: Asset) => image.objectUrl
    }), [rootId, images, fonts, divById])

    return <ViewDataProvider value={value}>{children}</ViewDataProvider>
}
