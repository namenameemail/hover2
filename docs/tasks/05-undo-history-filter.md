# Фильтр undo падает без payload

Источник: `TECH_DEBT.md`, «Фильтр undo падает на action без payload».

## Проблема

```ts
filter: action => !action.payload.nohistory
```

Редьюсер дерева получает все action приложения. У action без `payload` чтение `action.payload.nohistory` бросает `TypeError`, и dispatch падает. Флаг «не писать в историю» лежит в payload, а не в `meta`.

`selectReceivableCollectableParams` пишет в консоль на каждый вызов.

История хранит снимок всего дерева, лимит 10. Это ограничение механизма, в этой задаче его не менять.

## Где

- `src/LevelEditor/store/currentProject/tree/index.ts`
- Вызовы с `nohistory` в `DivForm`, `ReceivableForm`, `ReceivableCollectableForm`, `EditDiv`

## Сделать

Фильтр не читает `payload`, если его нет. Промежуточный драг по-прежнему не попадает в историю. Признак истории лежит в `meta`. Лог из селектора удалён.

## Готово, когда

- Action без `payload` не роняет dispatch.
- Промежуточное изменение не создаёт шаг undo, завершённое создаёт.
- Селектор параметров collectable ничего не пишет в консоль.
