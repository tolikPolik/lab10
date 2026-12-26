import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useCart } from "../context/CartContext";
import s from "./Layout.module.css";
import u from "./UI.module.css";
export default function Layout() {
  const { items, storageError } = useCart();
  const count = items.reduce((n, x) => n + x.quantity, 0);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className={s.shell}>
      <a
        href="#main"
        className={s.skip}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main").focus();
        }}
      >
        Перейти к содержимому
      </a>
      <header className={s.header}>
        <Link to="/" className={s.brand} aria-label="Тихий сад, главная">
          Тихий сад
        </Link>
        <nav aria-label="Главная навигация">
          <NavLink
            end
            className={({ isActive }) => (isActive ? s.active : "")}
            to="/"
          >
            Каталог букетов
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${s.cartLink} ${isActive ? s.active : ""}`
            }
            to="/cart"
          >
            Корзина <span className={s.counter}>{count}</span>
          </NavLink>
        </nav>
      </header>
      <main id="main" tabIndex={-1} className={s.main}>
        {storageError && (
          <p role="alert" className={u.notice}>
            {storageError}
          </p>
        )}
        <Outlet />
      </main>
      <footer className={s.footer}>
        <small>
          Учебный проект №10. Цены, наличие и заказы демонстрационные.
          <br />
          Оплата и отправка заказов в магазин не выполняются.
          <br />
          Фото букетов:{" "}
          <a href="https://flor2u.ru/" target="_blank" rel="noreferrer">
            Flor2u
          </a>
          .
        </small>
      </footer>
    </div>
  );
}
