# Сборка и типы разъехались

Источник: `TECH_DEBT.md`, «Сборка, зависимости, воспроизводимость».

## Проблема

TypeScript 4.6, Redux Toolkit 1.8 и Mantine Hooks 5 стоят рядом с Vite 5.4. В `tsconfig.json` путь `react` указывает на `./node_modules/@types/react`. Это пакет типов, не рантайм React.

## Где

- `package.json`
- `tsconfig.json`
- `tsconfig.node.json`

## Сделать

Убрать `paths.react` на `@types/react`. Поднять TypeScript и `@types/react` до версий, с которыми собирается текущий Vite. Поднятие RTK и Mantine не смешивать с правкой пути: если оно тянет ломку API, оставить отдельным шагом и записать это в задаче, а не делать молча.

## Готово, когда

- `import React from "react"` резолвится в пакет `react`.
- `tsc` проходит на версии TypeScript, которая не из 4.6.
- Редактор и плеер собираются.
