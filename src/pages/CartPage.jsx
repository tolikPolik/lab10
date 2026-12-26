import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../utils/formatters";
import CartSummary from "../components/CartSummary";
import placeholder from "../assets/placeholder.svg";
import s from "./Commerce.module.css";
import u from "../components/UI.module.css";
export default function CartPage() {
  const { items, change, remove, clear } = useCart();
  return (
    <div className={s.page}>
      <h1>Корзина</h1>
      {items.length ? (
        <div className={s.twoCol}>
          <section>
            <div className={s.cartTop}>
              <p className={u.muted}>Все выбранные букеты в одном месте</p>
              <button className={u.textButton} onClick={clear}>
                Очистить корзину
              </button>
            </div>
            <div className={s.cartList}>
              {items.map((p) => (
                <article key={p.id} className={s.cartItem}>
                  <Link to={`/product/${p.id}`} state={{ from: "/cart" }}>
                    <img
                      src={p.image || placeholder}
                      alt={p.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = placeholder;
                      }}
                    />
                  </Link>
                  <div>
                    <Link to={`/product/${p.id}`} state={{ from: "/cart" }}>
                      <h2>{p.title}</h2>
                    </Link>
                    <p className={u.muted}>
                      {p.category} · {money(p.price)} за букет
                    </p>
                    <div className={s.quantity}>
                      <button
                        aria-label={`Уменьшить количество «${p.title}»`}
                        disabled={p.quantity === 1}
                        onClick={() => change(p.id, p.quantity - 1)}
                      >
                        −
                      </button>
                      <output aria-label={`Количество «${p.title}»`}>
                        {p.quantity}
                      </output>
                      <button
                        aria-label={`Увеличить количество «${p.title}»`}
                        disabled={p.quantity === 99}
                        onClick={() => change(p.id, p.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className={s.itemEnd}>
                    <strong>{money(p.price * p.quantity)}</strong>
                    <button
                      className={u.textButton}
                      onClick={() => remove(p.id)}
                      aria-label={`Удалить «${p.title}»`}
                    >
                      Удалить
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <Link className={u.textButton} to="/">
              ← Продолжить выбор
            </Link>
          </section>
          <CartSummary items={items} checkoutLink />
        </div>
      ) : (
        <section className={u.empty}>
          <h2>Корзина пуста</h2>
          <p>Добавьте букет из каталога, чтобы оформить заказ.</p>
          <Link className={u.primary} to="/">
            Выбрать цветы
          </Link>
        </section>
      )}
    </div>
  );
}
