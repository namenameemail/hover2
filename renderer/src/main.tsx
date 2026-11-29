import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { ViewProvider } from '@/LevelEditor/components/Preview/context/ViewContext'
import { DivRefContext, DivRefProvider } from '@/LevelEditor/components/Preview/context/DivRefContext'
import { ViewDiv } from '@/LevelEditor/components/ViewDiv'
import { LocalViewDataProvider } from '@/LevelEditor/components/ViewDiv/context/LocalViewDataProvider'
import { RenderingData } from '@/LevelEditor/components/Export/export.types'
import { Vec } from '@/LevelEditor/store/currentProject/tree/types'

import styles from "./styles.module.css";

function App() {

    const [data, setData] = useState<RenderingData | null>(null);
    const gameParams = data?.gameParams;
    useEffect(() => {
        try {
            console.log(document.querySelector("#data")?.innerHTML);

            const data: RenderingData = JSON.parse(
                document.querySelector("#data")?.innerHTML || ""
            );
            setData(data);

            data?.fonts.forEach((fontAsset) => {
                const fontFace = new FontFace(
                    fontAsset.name,
                    "url(fonts/" + fontAsset.name + ")"
                );

                fontFace.load();
                fontFace.loaded
                    .then((e) => {
                        document.fonts.add(fontFace);
                    })
                    .catch((e) => console.error(e));
            });
        } catch (e) { }
    }, []);

    const backgroundStyle = useMemo(
        () => ({
            background: gameParams?.backgroundColor,
        }),
        [gameParams]
    );
    // костыль чтобы элементы зависимые от размера корня перерисовались когда реф рута получен
    useEffect(() => {
        setTimeout(() => {

            window.dispatchEvent(new Event('resize'));
        }, 1000)
    }, [])

    const getRootSize = useCallback((): Vec => {
        return [window.innerWidth, window.innerHeight];
    }, []);

    return data && (
        <div className={styles.app}>
            {/* <DivRefProvider> */}
            <LocalViewDataProvider data={data}>
                <ViewProvider getRootSize={getRootSize}>
                    <ViewDiv
                        id={data.rootId}
                        isRoot
                    />
                </ViewProvider>
            </LocalViewDataProvider>
            {/* </DivRefProvider> */}
        </div>
    );

}

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)

