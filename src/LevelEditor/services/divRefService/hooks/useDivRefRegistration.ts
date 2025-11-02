import { RefCallback, MutableRefObject, useCallback, useEffect, useRef } from "react";
import { refService } from "../refService";

export const useDivRefRegistration = (id: string, parentAngle: number): [
    divRef: MutableRefObject<HTMLDivElement | null>,
    setDivRef: RefCallback<HTMLDivElement>
] => {
    const divRef: MutableRefObject<HTMLDivElement | null> = useRef<HTMLDivElement | null>(null);

    const setDivRef: RefCallback<HTMLDivElement> = useCallback((node) => {
        divRef.current = node;
        refService.registerRef(id, divRef, parentAngle);
    }, [divRef, id, parentAngle]);

    useEffect(() => {
        refService.registerRef(id, divRef, parentAngle);
        return () => {
            refService.unregisterRef(id);
        };
    }, [divRef, id, parentAngle]);

    return [
        divRef,
        setDivRef
    ]
}