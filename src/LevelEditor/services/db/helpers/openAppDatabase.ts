export const APP_DB_VERSION = 2;

export type AppDatabaseOptions = {
    name: string,
    onupgradeneeded: (db: IDBDatabase, event: IDBVersionChangeEvent) => void
    onsuccess: (db: IDBDatabase) => void
    onerror: (error: DOMException | null) => void
}

export function openAppDatabase(options: AppDatabaseOptions) {
    const {
        name: dbName,
        onupgradeneeded,
        onsuccess,
        onerror,
    } = options;

    let db: IDBDatabase;

    const request = indexedDB.open(dbName, APP_DB_VERSION);

    request.onerror = function () {
        onerror(request.error);
    };

    request.onsuccess = function () {
        console.log("Success creating/accessing IndexedDB database");
        db = request.result;

        onsuccess(db);

        db.onerror = function (event) {
            const target = event.target;
            const error = target && "error" in target ? target.error : null;
            onerror(error instanceof DOMException ? error : null);
        };
    };

    request.onupgradeneeded = function (event) {
        const db = request.result;
        onupgradeneeded(db, event);
    };

}