# Ключи и селекторы пути нестабильны

Источник: `TECH_DEBT.md`, «Ресайз как способ перерисовать дерево», абзацы про ключи и `selectIdsPathById`.

## Проблема

Дети в `ViewDiv` получают `key={childIndex}`. Перестановка меняет identity узла.

`getIdsPathById` каждый вызов возвращает новый массив. Селектор создаётся в рендере: `selectIdsPathById(activeElementId)`. Сравнение результата по ссылке не выполняется, подписчики обновляются даже без смены пути.

## Где

- `src/LevelEditor/components/ViewDiv/index.tsx`
- `src/LevelEditor/utils/tree.ts`
- `src/LevelEditor/store/currentProject/tree/index.ts`
- `src/LevelEditor/regimes/Tree/Tree.tsx`
- `src/LevelEditor/regimes/Template/index.tsx`
- `src/LevelEditor/components/Preview/index.tsx`
- `src/LevelEditor/components/EditorCanvas/index.tsx`

## Сделать

Ключ узла — id дива. Путь сравнивается по содержимому: тот же набор id не даёт новый результат для `useSelector`.

## Готово, когда

- Смена порядка детей не перемонтирует узлы, которые остались в дереве.
- Повторный расчёт того же пути не меняет ссылку, которую видит `useSelector`, либо селектор мемоизирован.
