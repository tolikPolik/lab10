import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { money, decimal } from "../utils/formatters";
import placeholder from "../assets/placeholder.svg";
import Icon from "./Icon";
import s from "./ProductCard.module.css";
import u from "./UI.module.css";
export default function ProductCard({ product: p }) {
  const { add } = useCart();
  const location = useLocation();
  const [added, setAdded] = useState(false);
  const from = location.pathname + location.search;
  return (
    <article className={s.card}>
      <Link to={`/product/${p.id}`} state={{ from }} className={s.imageLink}>
        <img
          src={p.image || placeholder}
          alt={p.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholder;
          }}
        />
        {!p.inStock && <span className={s.sold}>Ожидаем поступление</span>}
      </Link>
      <div className={s.body}>
        <div className={s.meta}>
          <span>{p.category}</span>
          <span>☆ {decimal(p.rating)}</span>
        </div>
        <h3>
          <Link to={`/product/${p.id}`} state={{ from }}>
            {p.title}
          </Link>
        </h3>
        <div className={s.bottom}>
          <strong className={u.price}>{money(p.price)}</strong>
          <button
            className={s.add}
            disabled={!p.inStock}
            aria-label={`Добавить «${p.title}» в корзину`}
            onClick={() => {
              add(p);
              setAdded(true);
            }}
          >
            <Icon name={added ? "check" : "plus"} />
            <span>{added ? "Ещё один" : "В корзину"}</span>
          </button>
        </div>
        <span className={s.message} role="status">
          {added ? "Букет добавлен в корзину" : ""}
        </span>
      </div>
    </article>
  );
}
