# Отладочные `console.log`

Источник: `TECH_DEBT.md`, «Качество кода, которое видно с первого прохода».

## Проблема

В рабочих путях оставлены отладочные логи. Часть из них стоит в редьюсере и в IndexedDB, то есть выполняется на каждое действие, а не по явной ошибке.

## Где

- `src/LevelEditor/store/currentProject/tree/index.ts`
- `src/LevelEditor/store/currentProject/templates/index.ts`
- `src/LevelEditor/store/currentProject/assets/index.ts`
- `src/LevelEditor/services/db/index.ts`
- `src/LevelEditor/services/db/helpers/openAppDatabase.ts`
- `src/LevelEditor/services/db/helpers/createProjectsStore.ts`
- `src/LevelEditor/services/db/helpers/createAssetsStore.ts`
- `src/LevelEditor/regimes/Tree/Tree.tsx`
- `src/LevelEditor/regimes/Template/index.tsx`
- `src/LevelEditor/components/EditDiv/helpers/configureStyles.ts`
- `src/LevelEditor/components/DivForm/ReceivableForm/index.tsx`
- `src/LevelEditor/components/ActiveDivFormContainer/index.tsx`
- `src/components/inputs/Vec2NumberUnitInputDrag/Vec2NumberUnitInputDrag.tsx`
- `src/components/inputs/Vec2NumberUnitDrag/index.tsx`
- `src/components/inputs/BgSizeDragInput/index.tsx`
- `src/components/For/components/NumberDragPointerLockFor.tsx`
- `renderer/src/main.tsx`

## Сделать

Удалить логи, которые печатают промежуточное состояние. `console.error` оставить только там, где ошибка иначе никуда не попадает, и до задачи [03](03-persist-errors.md) не подменять им сообщение в UI.

Пустые хоткеи cut/copy/paste разбирает [08](08-regime-duplication.md). Здесь убирается сам вывод в консоль, если обработчик ещё жив.

## Готово, когда

- Поиск `console.log` по `src/` и `renderer/` пустой.
- Сохранение проекта и движение дерева не пишут в консоль.
