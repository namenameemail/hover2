# Схема проекта меняется без миграции

**Статус: закрыт** (2026-11-23).

Источник: `TECH_DEBT.md`, «Схема данных меняется без миграции».

## Проблема

`PROJECT_VERSION = 2`. У проекта появились `version`, `createdAt`, `updatedAt`, но загрузка из IndexedDB кладёт запись как есть. `saveCurrentProject` пишет `createdAt` из уже загруженного проекта. У старой записи поля нет, в базу уходит `undefined`.

Поля фона переименованы: было `backgroundSize: Vec2` и `backgroundSizeMono`, стало `backgroundSize: NumberUnit` и `backgroundSizeStereo`. Старый проект после загрузки отдаёт в стили другую форму. Тип это не ловит.

Версия IndexedDB зашита как `1` в `openAppDatabase`. `onupgradeneeded` срабатывает только при смене версии. `updateObjectStore` всегда вызывает `createObjectStore` и падает, если store уже есть. Схему базы нельзя менять.

## Где

- `src/LevelEditor/store/projectsManager/version.ts`
- `src/LevelEditor/store/projectsManager/index.ts`
- `src/LevelEditor/store/projectsManager/types.ts`
- `src/LevelEditor/store/currentProject/tree/types.ts`
- `src/LevelEditor/services/db/helpers/openAppDatabase.ts`
- `src/LevelEditor/services/db/helpers/createProjectsStore.ts`
- `src/LevelEditor/services/db/helpers/createAssetsStore.ts`

## Сделать

Загрузка приводит проект к текущей версии до того, как он попадает в store и обратно в базу. Старым записям проставляются `version`, `createdAt`, `updatedAt`. Старые поля фона переводятся в текущие. Повышение версии IndexedDB не вызывает `createObjectStore` для уже существующего store.

## Готово, когда

- Проект, сохранённый до версии 2, открывается и сохраняется с числовым `createdAt` и текущей формой `backgroundSize`.
- Повторное открытие базы с уже созданными store не падает.
- Для версии документа есть явная функция миграции, а не присваивание полей в месте сохранения.
