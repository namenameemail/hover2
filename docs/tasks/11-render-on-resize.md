# Дерево перерисовывается через resize

Источник: `TECH_DEBT.md`, «Ресайз как способ перерисовать дерево».

## Проблема

Каждый `ViewDiv` вешает свой `resize` на `window` и кладёт стили в локальный state. Стили не считаются из пропсов в рендере. В зависимостях `resizeHandler` нет `getRootSize`.

Плеер после маунта делает `setTimeout(..., 1000)` и шлёт `window.resize`. В комментарии это названо костылём, чтобы элементы, зависящие от корня, перерисовались. `DivRefProvider` в плеере закомментирован.

Размер корня в редакторе берётся из ref-сервиса, в плеере — из `window.innerWidth` и `window.innerHeight`. У `ViewProvider` два контракта.

## Где

- `src/LevelEditor/components/ViewDiv/index.tsx`
- `src/LevelEditor/components/Preview/context/ViewContext.tsx`
- `src/LevelEditor/components/Preview/index.tsx`
- `renderer/src/main.tsx`
- `src/LevelEditor/components/EditDiv/hooks/useDivStyles.ts`

## Сделать

Стили узла выводятся из его параметров и размера корня во время рендера. Подписка на resize одна на дерево либо её нет, если размер приходит сверху. Таймер на секунду удалён. Редактор и плеер передают размер корня одним способом.

## Готово, когда

- Число слушателей `resize` не равно числу узлов.
- Первая отрисовка плеера не зависит от `setTimeout` на 1000 мс.
- `getRootSize` не читается из устаревшего замыкания.
