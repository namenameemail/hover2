# Нет границы между редактором и плеером

**Статус: закрыт** (2026-11-29).

Источник: `TECH_DEBT.md`, «Нет границы между редактором и плеером».

## Проблема

Плеер импортирует `ViewDiv`, `ViewContext` и типы стора редактора. Редактор импортирует сырой HTML плеера. Общего модуля модели и рендера нет.

Входы:

- `editor/` — рабочий (`e.dev`)
- `renderer/` и копия `renderer-dev/`
- `src/main.tsx` и `src/App.tsx` дублируют `editor/src/App.tsx`

`tsconfig.json` включает `src` и `editor/src`. `renderer/src` в проверку типов не входит.

## Где

- `renderer/src/main.tsx`
- `renderer-dev/`
- `src/main.tsx`
- `src/App.tsx`
- `editor/src/App.tsx`
- `tsconfig.json`
- `src/LevelEditor/components/ViewDiv/`
- `src/LevelEditor/components/Preview/context/ViewContext.tsx`

## Сделать

Модель дива и рендер дерева доступны плееру без импорта store редактора. Лишние входы убраны: один вход редактора, один вход плеера. `tsc` проверяет код плеера.

## Готово, когда

- В `renderer/src` нет импорта слайсов, thunk и `store`.
- `renderer-dev/` и дублирующий вход `src/main.tsx` удалены или сведены к одному используемому входу.
- `tsc` падает, если сломан тип в плеере.
