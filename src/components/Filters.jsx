import { categories } from "../api/products";
import Icon from "./Icon";
import s from "./Filters.module.css";
import u from "./UI.module.css";
export default function Filters({ filters, setFilters, error, onReset }) {
  function update(key, value) {
    setFilters({ ...filters, [key]: value });
  }
  return (
    <aside className={s.sidebar} aria-label="Фильтры каталога">
      <div className={s.heading}>
        <h2>Фильтры</h2>
      </div>
      <label className={s.search}>
        <Icon name="search" />
        <input
          type="search"
          aria-label="Поиск по названию"
          value={filters.q}
          placeholder="Название букета"
          onChange={(e) => update("q", e.target.value)}
        />
      </label>
      <fieldset>
        <legend>Какие цветы?</legend>
        <label className={s.radio}>
          <input
            type="radio"
            name="category"
            checked={!filters.category}
            onChange={() => update("category", "")}
          />
          Все букеты
        </label>
        {categories.map((c) => (
          <label key={c} className={s.radio}>
            <input
              type="radio"
              name="category"
              checked={filters.category === c}
              onChange={() => update("category", c)}
            />
            {c}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Стоимость, ₽</legend>
        <div className={s.range}>
          <label>
            <span>От</span>
            <input
              aria-label="Цена от"
              type="number"
              min="0"
              value={filters.min}
              onChange={(e) => update("min", e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "range-error" : undefined}
            />
          </label>
          <label>
            <span>До</span>
            <input
              aria-label="Цена до"
              type="number"
              min="0"
              value={filters.max}
              onChange={(e) => update("max", e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "range-error" : undefined}
            />
          </label>
        </div>
        {error && (
          <p id="range-error" role="alert" className={u.error}>
            {error}
          </p>
        )}
      </fieldset>
      <label className={s.radio}>
        <input
          type="checkbox"
          checked={filters.stock}
          onChange={(e) => update("stock", e.target.checked)}
        />
        Только в наличии
      </label>
      <button className={u.textButton} onClick={onReset}>
        Сбросить фильтры
      </button>
      <p className={s.note}>Скидка 10% на цветы от 7 000 ₽.</p>
    </aside>
  );
}
