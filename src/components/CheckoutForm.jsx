import { useState } from "react";
import { validateOrder, COMMENT_LIMIT } from "../utils/validators";
import s from "../pages/Commerce.module.css";
import u from "./UI.module.css";
export const initialDraft = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  deliveryType: "courier",
  comment: "",
};
export default function CheckoutForm({ draft, setDraft, onSubmit }) {
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const errors = validateOrder(draft);
  function change(name, value) {
    setDraft((d) => ({ ...d, [name]: value }));
  }
  function visible(name) {
    return (
      (submitted ||
        touched[name] ||
        (name === "comment" && draft.comment.length > COMMENT_LIMIT)) &&
      errors[name]
    );
  }
  function field(name, title, type = "text", extra = {}) {
    const error = visible(name);
    return (
      <div className={s.field}>
        <label htmlFor={name}>{title}</label>
        <input
          id={name}
          name={name}
          type={type}
          value={draft[name]}
          onChange={(e) => change(name, e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, [name]: true }))}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          {...extra}
        />
        {error && (
          <span id={`${name}-error`} className={u.error} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      const first = Object.keys(errors)[0];
      document.getElementById(first)?.focus();
      return;
    }
    onSubmit();
  }
  return (
    <form className={s.form} noValidate onSubmit={submit}>
      <h2>Данные для заказа</h2>
      {field("fullName", "Ваше имя", "text", { autoComplete: "name" })}
      <div className={s.formRow}>
        {field("email", "Email", "email", { autoComplete: "email" })}
        {field("phone", "Телефон", "tel", {
          autoComplete: "tel",
          placeholder: "+7 900 000-00-00",
        })}
      </div>
      <fieldset className={s.delivery}>
        <legend>Как получить букет</legend>
        <label>
          <input
            type="radio"
            name="deliveryType"
            value="courier"
            checked={draft.deliveryType === "courier"}
            onChange={() => change("deliveryType", "courier")}
          />
          Курьером · 350 ₽
        </label>
        <label>
          <input
            type="radio"
            name="deliveryType"
            value="pickup"
            checked={draft.deliveryType === "pickup"}
            onChange={() => change("deliveryType", "pickup")}
          />
          Самовывоз · бесплатно
        </label>
      </fieldset>
      {draft.deliveryType === "courier" ? (
        field("address", "Адрес доставки", "text", {
          autoComplete: "street-address",
          placeholder: "Улица, дом, квартира",
        })
      ) : (
        <p className={u.notice}>
          Самовывоз выбран. В учебной версии адрес мастерской не используется.
        </p>
      )}
      <div className={s.field}>
        <label htmlFor="comment">
          Записка к заказу <span className={u.muted}>(необязательно)</span>
        </label>
        <textarea
          rows="4"
          id="comment"
          value={draft.comment}
          onChange={(e) => change("comment", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, comment: true }))}
          aria-invalid={Boolean(visible("comment"))}
          aria-describedby={
            visible("comment") ? "comment-count comment-error" : "comment-count"
          }
          placeholder="Текст открытки или пожелания к букету"
        />
        <div className={s.formMeta}>
          {visible("comment") ? (
            <span id="comment-error" className={u.error} role="alert">
              {errors.comment}
            </span>
          ) : (
            <span />
          )}
          <span
            id="comment-count"
            className={draft.comment.length > COMMENT_LIMIT ? u.error : u.muted}
          >
            {draft.comment.length} / {COMMENT_LIMIT}
          </span>
        </div>
      </div>
      <p className={s.small}>
        Это учебная форма. Используйте вымышленные контакты. Данные не
        отправляются на сервер, оплата не списывается.
      </p>
      <button className={u.primary} type="submit">
        Подтвердить учебный заказ →
      </button>
    </form>
  );
}
