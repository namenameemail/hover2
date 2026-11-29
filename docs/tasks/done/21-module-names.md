# Имена не говорят, что делает модуль

**Статус: закрыт** (2026-11-29).

Источник: `TECH_DEBT.md`, «Сборка, зависимости, воспроизводимость».

## Проблема

Слайс менеджера проектов называется `activeElement`. Файл `_BlurEnterTextInputWithSuggestionsFor.tsx` выглядит как черновик. Имена пакетов `hhoovveerr` и `bbuutoonnss` сами по себе не объясняют роль.

Репозиторий и npm-имя продукта в этой задаче не переименовывать.

## Где

- `src/LevelEditor/store/projectsManager/index.ts`
- `src/components/For/components/_BlurEnterTextInputWithSuggestionsFor.tsx`
- README из [16](../16-lint-format-ci.md), если он уже есть

## Сделать

Имя слайса совпадает с менеджером проектов. Файл с префиксом `_` переименован по роли компонента или удалён, если на него нет импортов. В README одна строка, что редактирует этот проект и откуда берётся `bbuutoonnss`.

## Готово, когда

- В коде нет слайса `activeElement`.
- В `src/components/For/components/` нет файла, имя которого начинается с `_`.
- README говорит, что делает приложение.
