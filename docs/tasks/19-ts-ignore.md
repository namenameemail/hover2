# `@ts-ignore` при включённом strict

Источник: `TECH_DEBT.md`, «Сборка, зависимости, воспроизводимость».

## Проблема

`strict: true` включён, но ошибки закрыты `@ts-ignore`. Так помечены импорт `file-saver` и компоненты `Export`, `ImageSelect`, `FontSelect`, `CollectableSelect`, `EditorCanvas`, сторы assets и templates.

## Где

- `src/LevelEditor/components/Export/Export.tsx`
- `src/LevelEditor/components/EditorCanvas/index.tsx`
- `src/LevelEditor/components/ImageSelect/index.tsx`
- `src/LevelEditor/components/FontSelect/index.tsx`
- `src/LevelEditor/components/CollectableSelect/index.tsx`
- `src/LevelEditor/components/Brushes/index.tsx`
- `src/LevelEditor/components/Assets/components/AssetBrowser/index.tsx`
- `src/LevelEditor/components/Assets/components/ImageBrowserItem/index.tsx`
- `src/LevelEditor/components/Assets/components/FontBrowserItem/index.tsx`
- `src/LevelEditor/store/currentProject/assets/index.ts`
- `src/LevelEditor/store/currentProject/templates/index.ts`

## Сделать

Убрать `@ts-ignore`. Для `file-saver` поставить типы или описать модуль локально. Ошибки, которые директива скрывала, исправить в типах, а не новым игнором.

## Готово, когда

- В `src/` нет `@ts-ignore` и `@ts-expect-error`.
- `tsc` проходит со `strict`.
