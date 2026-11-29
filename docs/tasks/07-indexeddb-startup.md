# IndexedDB открывается при импорте модуля

Источник: `TECH_DEBT.md`, «IndexedDB стартует побочным эффектом импорта».

## Проблема

`editor/src/App.tsx` импортирует `@/LevelEditor/services/db`. Модуль сразу открывает базу и диспатчит в singleton `store`. И `onupgradeneeded`, и `onsuccess` грузят ассеты и проекты. Модуль нельзя импортировать в тесте, нельзя подменить базу, нельзя поднять второй store.

`bindStoreToDb` открывает транзакцию и сохраняет `IDBObjectStore`. Транзакция закрывается сама, ссылка мёртвая. `getAll` и `put` открывают транзакцию заново.

## Где

- `src/LevelEditor/services/db/index.ts`
- `src/LevelEditor/services/db/helpers/createProjectsStore.ts`
- `src/LevelEditor/services/db/helpers/createAssetsStore.ts`
- `editor/src/App.tsx`

## Сделать

База открывается явным вызовом при старте редактора, а не при импорте файла. Загрузка проектов и ассетов происходит один раз на успешное открытие. Хранилище не держит `IDBObjectStore` вне транзакции.

## Готово, когда

- Импорт модуля базы не открывает IndexedDB и не диспатчит в store.
- Первая загрузка списка проектов не выполняется дважды.
- Операции чтения и записи открывают свою транзакцию и не используют сохранённый `objectStore`.
