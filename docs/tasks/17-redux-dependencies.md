# Лишние пакеты Redux и логгер в проде

Источник: `TECH_DEBT.md`, «Сборка, зависимости, воспроизводимость».

## Проблема

`redux-logger` подключён в `configureStore` без проверки режима и попадает в прод. `redux-thunk` указан отдельной зависимостью, хотя он входит в Redux Toolkit 1.8. Прямая зависимость `redux` при наличии Toolkit не нужна: `AnyAction` импортируется из `redux`.

## Где

- `src/LevelEditor/store/index.ts`
- `package.json`
- импорты `AnyAction` и `ThunkAction` из `@reduxjs/toolkit` и `redux`

## Сделать

Логгер только в dev и не входит в production-сборку. Пакеты, которые уже даёт Toolkit, убраны из `dependencies`, импорты переведены на Toolkit.

## Готово, когда

- В бандле редактора для production нет `redux-logger`.
- В `package.json` нет отдельных `redux` и `redux-thunk`, если код их больше не импортирует.
- Store собирается, thunk и undo работают.
