import styles from './styles.module.css';
import cn from 'classnames';
import { File as FileInput, useClickOutside } from 'bbuutoonnss';
import { useCallback, useEffect, useRef, useState } from "react";
import { useEditorDispatch, useEditorSelector } from "../../store";
import {
    addFont,
    removeFont,
    selectFonts,
    updateFonts,
    updateImages
} from "../../store/assets";
// @ts-ignore
import { saveAs } from 'file-saver';

export interface ImageBrowserProps {
    className?: string;
}

export function FontBrowser(props: ImageBrowserProps) {

    const { className } = props;


    const elRef = useRef<HTMLDivElement>(null);
    const dispatch = useEditorDispatch();
    const fonts = useEditorSelector(selectFonts);

    useEffect(() => {
        dispatch(updateImages());
    }, []);

    useEffect(() => {
        dispatch(updateFonts());
    }, []);

    const onNewFont = useCallback(async (files: FileList) => {
        if (files?.[0]) {
            const file: File = files?.[0];

            dispatch(addFont({
                data: {
                    blob: file,
                    name: file.name,
                    size: file.size,
                }
            }));
        }
    }, []);


    const [open, setOpen] = useState(false);
    const handleToggle = useCallback(() => {
        setOpen(!open);
    }, [open]);


    useClickOutside(elRef, () => {
        setOpen(false);
    });


    useClickOutside(elRef, () => {
        setOpen(false);
    }, 'mouseup');

    return (
        <div className={cn({ [styles.open]: open }, styles.fontsBrowser, className)} ref={elRef}>
            <div className={styles.handler} onClick={handleToggle}>fonts <small>({fonts.length})</small></div>

            <div className={styles.content}>
                <div>
                    <FileInput
                        name={'imageBrowser2'} className={styles.fileInput}
                        onChange={onNewFont}
                    >+</FileInput>
                </div>
                <div className={styles.fonts}>
                    {fonts.map(({ objectUrl, name, size }) => {
                        return (
                            <div className={styles.font} key={name}>
                                <div className={styles.name} style={{ fontFamily: "'" + name + "'" }}>{name}</div>
                                {/*<div>{size}</div>*/}
                                <button onClick={() => {
                                    dispatch(removeFont(name));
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

