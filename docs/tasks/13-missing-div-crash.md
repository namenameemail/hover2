# Битый id гасит всё дерево

Источник: `TECH_DEBT.md`, «Ресайз как способ перерисовать дерево», абзац про error boundary.

## Проблема

Error boundary нет. `selectDivById` и `LocalViewDataProvider` бросают, если дива с id нет. Ошибка в одном узле размонтирует всё приложение React.

## Где

- `src/LevelEditor/store/currentProject/tree/index.ts`
- `src/LevelEditor/components/ViewDiv/context/LocalViewDataProvider.tsx`
- `src/LevelEditor/components/ViewDiv/index.tsx`
- `editor/src/main.tsx`
- `renderer/src/main.tsx`

## Сделать

Отсутствие дива не роняет соседние узлы и оболочку редактора. Место сбоя показывает, какого id не хватает. Исключение в данных по-прежнему не маскируется пустым экраном без сообщения.

## Готово, когда

- Проект со ссылкой на отсутствующий id открывается, а не остаётся белым экраном.
- В плеере битый id не сносит всю страницу молча.
