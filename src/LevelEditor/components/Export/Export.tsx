import styles from './styles.module.css';
import cn from 'classnames';
import React, { useCallback, useRef, useState } from "react";
import { useEditorSelector } from "../../store";
import {
    selectFonts,
    selectImages,
} from "../../store/currentProject/assets";
import JSZip from "jszip";
// @ts-ignore
import { saveAs } from 'file-saver';
import { Asset } from "../../store/currentProject/assets/types";
import { selectTreeRoot } from "../../store/currentProject/tree";
import { Div, DivById, DivId } from "../../store/currentProject/tree/types";
import { AppState } from "../../store/types";
import { store } from "../../store";
import { loadPlayerHtml } from 'virtual:player-html';
import { buildSiteHtml } from './siteHtml';
import { GameParams } from "../../store/currentProject/gameParams/types";
import { selectGameParams } from "../../store/currentProject/gameParams";
import { For } from "../../../components/For";
import { useClickOutside } from "bbuutoonnss";
import { TextInputFor } from "../../../components/For/components/TextInputFor";
import { ImageSelect } from "../ImageSelect";

export interface ExportProps {
    className?: string;
}

async function downloadTestZip(filename: string, title: string, favicon: number | null, images: Asset[], fonts: Asset[], rootId: DivId, divById: DivById, gameParams: GameParams) {
    const zip = new JSZip();
    const site = zip.folder("site");
    const imagesFolder = zip.folder("site/images");
    const fontsFolder = zip.folder("site/fonts");

    const addAssetFile = async (folder: JSZip | null, asset: Asset) => {
        const blob = await fetch(asset.objectUrl).then(r => r.blob());
        folder?.file(asset.name, blob, { binary: true });
    };

    await Promise.all([
        ...images.map((assetImage) => addAssetFile(imagesFolder, assetImage)),
        ...fonts.map((assetFont) => addAssetFile(fontsFolder, assetFont)),
    ]);

    const html = buildSiteHtml(await loadPlayerHtml(), {
        data: { images, fonts, rootId, divById, gameParams },
        title,
        faviconName: images.find(({ id }) => id === favicon)?.name,
    });

    site?.file('index.html', html);

    zip.generateAsync({ type: "blob" }).then(function (content) {
        saveAs(
            content,
            filename + (filename.substring(filename.length - 4) === ".zip" ? '' : '.zip')
        );
    });
}

export interface ExportParams {
    fileName: string;
    favicon: number | null;
    title: string;
}

export function Export(props: ExportProps) {

    const { className } = props;

    const [formState, setFormState] = useState<ExportParams>({ fileName: '', title: '', favicon: null });

    const root = useEditorSelector(selectTreeRoot);
    const gameParams = useEditorSelector(selectGameParams);
    const images = useEditorSelector(selectImages);
    const fonts = useEditorSelector(selectFonts);
    const divById = (store.getState() as AppState).currentProject.tree.present.div;

    const elRef = useRef<HTMLDivElement>(null);

    useClickOutside(elRef, () => {
        setOpen(false);
    });

    useClickOutside(elRef, () => {
        setOpen(false);
    }, 'mouseup');

    const onDownloadZip = useCallback(() => {
        root && downloadTestZip(formState.fileName, formState.title, formState.favicon, images, fonts, root.id, divById, gameParams);
    }, [formState, images, fonts, root, divById, gameParams]);


    const [open, setOpen] = useState(false);

    const handleToggle = useCallback(() => {
        setOpen((open) => !open);
    }, []);
    const handleClose = useCallback(() => {
        setOpen(false);
    }, []);
    const handleExport = useCallback(() => {
        onDownloadZip();
    }, [onDownloadZip]);


    const handleFaviconChange = useCallback((favicon: number | null) => {
        setFormState(state => ({
            ...state,
            favicon,
        }))
    }, [])

    return (
        <div ref={elRef} className={cn({ [styles.open]: open }, styles.export, className)}>
            <div className={styles.handler} onClick={handleToggle}>export</div>
            <div className={styles.modal}>
                <For
                    className={styles.form}
                    value={formState}
                    onChange={setFormState}
                >
                    <TextInputFor
                        changeOnBlur
                        name="fileName"
                        placeholder={'file name'}
                        title={'file name'}
                        className={styles.textInput}
                    />
                    <TextInputFor
                        changeOnBlur
                        name="title"
                        placeholder={'page title'}
                        title={'page title'}
                        className={styles.textInput}
                    />
                    <ImageSelect
                        name={'favicon'}
                        value={formState.favicon}
                        onChange={handleFaviconChange}
                        className={styles.textInput}
                    />
                </For>
                {/*<div className={styles.modal}>*/}

                {/*</div>*/}
                <div className={styles.buttons}>
                    <button onClick={handleExport}>export</button>
                </div>
            </div>
        </div>
    );
}

