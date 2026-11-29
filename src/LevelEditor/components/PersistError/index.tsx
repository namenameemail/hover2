import { useEditorSelector } from "../../store";
import { selectPersistError } from "../../store/projectsManager";
import styles from "./styles.module.css";

export function PersistError() {
    const message = useEditorSelector(selectPersistError);

    if (!message) {
        return null;
    }

    return <div className={styles.error}>{message}</div>;
}
