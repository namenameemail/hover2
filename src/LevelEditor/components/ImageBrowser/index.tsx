import styles from './styles.module.css';
import cn from 'classnames';
import { File as FileInput, useClickOutside } from 'bbuutoonnss';
import { useCallback, useEffect, useRef, useState } from "react";
import { useEditorDispatch, useEditorSelector } from "../../store";
import {
    addImage,
    removeImage,
    selectImages,
    updateFonts,
    updateImages
} from "../../store/assets";
// @ts-ignore
import { saveAs } from 'file-saver';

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
        dispatch(updateImages());
    }, []);

    // useEffect(() => {
    //     dispatch(updateFonts());
    // }, []);

    useClickOutside(elRef, () => {
        setOpen(false);
    });
    useClickOutside(elRef, () => {
        setOpen(false);
    }, 'mouseup');


    const onNewImage = useCallback(async (files: FileList) => {
        if (files?.[0]) {
            const file: File = files?.[0];

            console.log(file);
            // const blob: string = await readBlobFileAsText(file);
            dispatch(addImage({
                data: {
                    blob: file,
                    name: file.name,
                    size: file.size,
                }
            }));
        }
    }, []);


    // const timerRef = useRef<number>(0)
    // const handleMouseOut = useCallback(() => {
    //     if (timerRef.current) {
    //         clearTimeout(timerRef.current)
    //     }
    //     timerRef.current = setTimeout(() => {
    //         setOpen(false)
    //     }, 1000)
    //
    // }, [timerRef]);
    // const handleMouseEnter = useCallback(() => {
    //     if (timerRef.current) {
    //         clearTimeout(timerRef.current)
    //         timerRef.current = 0
    //     }
    // }, [timerRef]);

    return (
        <div className={cn({[styles.open]: open}, styles.imageBrowser, className)}
             ref={elRef}
             // onMouseEnter={handleMouseEnter}
             // onMouseLeave={handleMouseOut}
        >
            <div className={styles.handler} onClick={handleToggle}>
                images <small>({images.length})</small>
            </div>
            <div className={cn( styles.content)}>
                <div>
                    <FileInput
                        name={'imageBrowser1'}
                        className={styles.fileInput}
                        onChange={onNewImage}
                    >+</FileInput>
                </div>
                <div className={styles.images}>
                    {images.slice(0).reverse().map(({ objectUrl, name, size }) => {
                        return (
                            <div className={styles.image} key={name}>
                                <img src={objectUrl} width={30} height={30}/>
                                <div className={styles.imageName}>
                                    {name}
                                </div>
                                {/*<div>{size}</div>*/}
                                <button onClick={() => {
                                    dispatch(removeImage(name));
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

