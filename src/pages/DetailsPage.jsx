import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../api/client";
import { useRequest } from "../hooks/useRequest";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { money, decimal } from "../utils/formatters";
import StatusView from "../components/StatusView";
import NotFoundPage from "./NotFoundPage";
import placeholder from "../assets/placeholder.svg";
import s from "./Commerce.module.css";
import u from "../components/UI.module.css";
export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { add } = useCart();
  const result = useRequest(getProduct, id);
  const [added, setAdded] = useState(false);
  const p = result.data;
  function back() {
    const from = location.state?.from;
    navigate(
      typeof from === "string" && from.startsWith("/") && !from.startsWith("//")
        ? from
        : "/",
    );
  }
  return (
    <div className={s.page}>
      <button className={u.textButton} onClick={back}>
        ← Вернуться к букетам
      </button>
      <StatusView {...result}>
        {p ? (
          <article className={s.details}>
            <img
              src={p.image || placeholder}
              alt={p.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = placeholder;
              }}
            />
            <section>
              <span className={u.badge}>{p.category}</span>
              <h1>{p.title}</h1>
              <p className={u.muted}>
                ☆ {decimal(p.rating)} ·{" "}
                {p.inStock ? "В наличии" : "Ожидаем поступление"}
              </p>
              <p>{p.description}</p>
              <p className={u.price}>{money(p.price)}</p>
              <div className={u.row}>
                <button
                  className={u.primary}
                  disabled={!p.inStock}
                  onClick={() => {
                    add(p);
                    setAdded(true);
                  }}
                >
                  Добавить в корзину
                </button>
                <Link className={u.secondary} to="/cart">
                  Перейти в корзину
                </Link>
              </div>
              <p role="status" className={s.status}>
                {added
                  ? "Букет добавлен. Можно продолжить выбор или оформить заказ."
                  : ""}
              </p>
              <hr className={u.divider} />
              <h2>Небольшие детали</h2>
              <p>
                Упаковка и открытка включены в стоимость. Фотографии взяты из
                каталога Flor2u. Это учебная витрина, реальная покупка не
                выполняется.
              </p>
            </section>
          </article>
        ) : result.status === "success" ? (
          <NotFoundPage message="Такого букета в каталоге нет." />
        ) : null}
      </StatusView>
    </div>
  );
}
