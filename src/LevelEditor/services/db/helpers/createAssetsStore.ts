export type AssetDatabaseOptions = {
    name: string,
    db: IDBDatabase,
}

export function createAssetsDatabase<TItem>(options: AssetDatabaseOptions) {
    const {
        name: dbName,
        db,
    } = options;


    db.createObjectStore(dbName, { keyPath: 'name' });

    const getAll = (): Promise<TItem[]> => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([dbName], 'readwrite');
            const get = transaction.objectStore(dbName).getAll()
            get.onsuccess = function (event) {

                resolve(get.result)
            };
            get.onerror = function (event) {

                reject(get.error)
            };
        });

    }

    const put = (item: TItem) => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(["fonts"], 'readwrite');

            const put = transaction.objectStore("fonts").put(item);

            put.onsuccess = (event) => {
                resolve(put.result)
            }

            put.onerror = (event) => {
                resolve(put.error)

            }
        })

    };

    const remove = (name: string) => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(["fonts"], 'readwrite');

            const request = transaction.objectStore("fonts").delete(name);

            request.onsuccess = (event) => {
                resolve(request.result)
            }

            request.onerror = (event) => {
                resolve(request.error)

            }
        })

    };

    return {
        getAll,
        put,
        remove,
    }
}