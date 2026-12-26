import { Link } from "react-router-dom";
import s from "./Commerce.module.css";
import u from "../components/UI.module.css";
export default function NotFoundPage({
  message = "Похоже, эта дорожка не ведёт к цветам.",
}) {
  return (
    <section className={`${s.page} ${u.empty}`}>
      <span className={u.badge}>404</span>
      <h1>Здесь пока ничего не растёт</h1>
      <p>{message}</p>
      <Link className={u.primary} to="/">
        Вернуться в каталог
      </Link>
    </section>
  );
}
