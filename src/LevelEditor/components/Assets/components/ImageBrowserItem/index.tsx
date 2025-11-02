import styles from './styles.module.css';
import cn from 'classnames';
import { File as FileInput, useClickOutside } from 'bbuutoonnss';
import { useCallback, useEffect, useRef, useState } from "react";
import { useEditorDispatch, useEditorSelector } from "../../store";
import {
    addAsset,
    removeAsset,
    selectImages,
    updateAssets
} from "../../store/currentProject/assets";
// @ts-ignore
import { saveAs } from 'file-saver';
import { useAssets } from "../Assets/hooks/useAssets";

export interface ImageBrowserProps {
    className?: string;
}

export function ImageBrowser(props: ImageBrowserProps) {

    const { className } = props;


    const [open, setOpen] = useState(false);
    const handleToggle = useCallback(() => {
        setOpen(!open);
    }, [open]);

    const elRef = useRef<HTMLDivElement>(null);
    const dispatch = useEditorDispatch();
    const images = useEditorSelector(selectImages);

    useEffect(() => {
        dispatch(updateAssets('images'));
    }, []);

    useClickOutside(elRef, () => {
        setOpen(false);
    });
    useClickOutside(elRef, () => {
        setOpen(false);
    }, 'mouseup');


    const onNewFile = useCallback(async (files: FileList) => {
        if (files?.[0]) {
            const file: File = files?.[0];

            dispatch(addAsset('images', {
                data: {
                    blob: file,
                    name: file.name,
                    size: file.size,
                }
            }));
        }
    }, []);


    return (
        <div className={cn({[styles.open]: open}, styles.imageBrowser, className)}
             ref={elRef}
        >
            <div className={styles.handler} onClick={handleToggle}>
                images <small>({images.length})</small>
            </div>
            <div className={cn( styles.content)}>
                <div>
                    <FileInput
                        name={'imageBrowser1'}
                        className={styles.fileInput}
                        onChange={onNewFile}
                    >+</FileInput>
                </div>
                <div className={styles.images}>
                    {images.slice(0).reverse().map(({ objectUrl, name, id, size }) => {
                        return (
                            <div className={styles.image} key={name}>
                                <img src={objectUrl} width={30} height={30}/>
                                <div className={styles.imageName}>
                                    {name}
                                </div>
                                {/*<div>{size}</div>*/}
                                <button onClick={() => {
                                    dispatch(removeAsset('images', id));
                                }}>del
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}

