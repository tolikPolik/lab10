import u from "./UI.module.css";
export default function StatusView({
  status,
  error,
  retry,
  empty = false,
  children,
}) {
  if (status === "idle" || status === "loading")
    return (
      <div className={u.loading} role="status">
        Собираем витрину цветов…
      </div>
    );
  if (status === "error")
    return (
      <div className={u.empty}>
        <h2>Не получилось загрузить</h2>
        <p role="alert">{error}</p>
        <button className={u.primary} onClick={retry}>
          Повторить загрузку
        </button>
      </div>
    );
  if (empty)
    return (
      <div className={u.empty}>
        <h2>Букеты не найдены</h2>
        <p>Попробуйте изменить запрос или сбросить фильтры.</p>
      </div>
    );
  return children;
}
