# `For` стирает тип поля

Источник: `TECH_DEBT.md`, «`For` стирает тип значения».

## Проблема

`ForProvider` кастует значение в `ForContextValue` через `unknown`. `useForField` читает объект как `{ [name: string]: any }`. Неверное `name` компилятор не видит.

`For` объявляет `onChange` как `(value, name?, isIntermediate?) => void`. Контекст вызывает его как `(value, isIntermediate)`. Второй аргумент — не имя поля.

## Где

- `src/components/For/index.tsx`
- `src/components/For/context.tsx`
- `src/components/For/hoc/forField.tsx`

## Сделать

Имя поля связано с типом значения. Ошибка в `name` видна при проверке типов. Сигнатура `onChange` совпадает с тем, как её вызывают. Касты через `unknown` и `any` в этом слое убраны.

## Готово, когда

- Несуществующее поле в `name` не компилируется.
- Промежуточный `onChange` получает флаг промежуточного значения вторым аргументом, если имя туда не передаётся, и это отражено в типе.
- В `context.tsx` нет `any` на значении формы.
