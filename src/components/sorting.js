import {sortCollection, sortMap} from "../lib/sort.js";


export function initSorting(columns) {
    return (data, state, action) => {
        let field = null;
        let order = null;
if (action && action.name === 'sort') {
    // #3.1 — запоминаем выбранный режим
    action.dataset.value = sortMap[action.dataset.value]; // переключаем состояние кнопки ПО КРУГУ
    field = action.dataset.field;                         // поле сортировки лежит в data-field кнопки
    order = action.dataset.value;                         // направление — прямо из обновлённого data-value

    // #3.2 — сбрасываем остальные колонки
    columns.forEach(column => {
        if (column.dataset.field !== action.dataset.field) {
            column.dataset.value = 'none';                // у других кнопок — исходное состояние
        }
    });
} else {
    // #3.3 — при любой другой перерисовке восстанавливаем активную сортировку
    columns.forEach(column => {
        if (column.dataset.value !== 'none') {
            field = column.dataset.field;
            order = column.dataset.value;
        }
    });
}

        return sortCollection(data, field, order);
    }
}