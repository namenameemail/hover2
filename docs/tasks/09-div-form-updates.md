# Обновление дива скопировано по формам

Источник: `TECH_DEBT.md`, «Формы дива размножены копированием».

## Проблема

Один и тот же набор `updateDivStyleParameters`, `updateDivPositionParameters`, `updateDivBehaviourParameters` и соседних dispatch повторён в `DivForm`, `ReceivableForm` и `ReceivableCollectableForm`. Поле вроде `backgroundSize` легко обновить в одной форме и забыть в остальных.

## Где

- `src/LevelEditor/components/DivForm/DivForm.tsx`
- `src/LevelEditor/components/DivForm/ReceivableForm/index.tsx`
- `src/LevelEditor/components/DivForm/ReceivableCollectableForm/index.tsx`

## Сделать

Запись стиля, позиции и поведения дива идёт через один слой. Формы оставляют себе только свой набор полей.

## Готово, когда

- Смена флага `nohistory` или имени action делается в одном месте.
- Три формы не содержат скопированные обработчики `onChange`.
