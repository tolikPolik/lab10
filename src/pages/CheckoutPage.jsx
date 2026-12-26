import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { cartTotals } from "../utils/calculations";
import { money } from "../utils/formatters";
import CartSummary from "../components/CartSummary";
import CheckoutForm, { initialDraft } from "../components/CheckoutForm";
import s from "./Commerce.module.css";
import u from "../components/UI.module.css";
export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [draft, setDraft] = useState(initialDraft);
  const [receipt, setReceipt] = useState(null);
  function submit() {
    setReceipt({
      id: `TS-${Date.now().toString().slice(-6)}`,
      name: draft.fullName.trim(),
      amount:
        cartTotals(items).total + (draft.deliveryType === "courier" ? 350 : 0),
    });
    clear();
  }
  return (
    <div className={s.page}>
      <h1>Оформление заказа</h1>
      {receipt ? (
        <section className={u.empty} role="status">
          <span className={u.badge}>УЧЕБНЫЙ ЗАКАЗ СОЗДАН</span>
          <h2 className={s.successTitle}>Спасибо, {receipt.name}!</h2>
          <p>
            Номер {receipt.id}. Сумма {money(receipt.amount)}.<br />
            Оформление завершено внутри приложения. В магазин заказ не
            отправлен.
          </p>
          <Link className={u.primary} to="/">
            Вернуться к букетам
          </Link>
        </section>
      ) : !items.length ? (
        <section className={u.empty}>
          <h2>Сначала выберите букет</h2>
          <p>Для оформления нужен хотя бы один товар в корзине.</p>
          <Link className={u.primary} to="/">
            Открыть каталог
          </Link>
        </section>
      ) : (
        <div className={s.twoCol}>
          <CheckoutForm draft={draft} setDraft={setDraft} onSubmit={submit} />
          <CartSummary
            items={items}
            delivery={draft.deliveryType === "courier" ? 350 : 0}
          />
        </div>
      )}
    </div>
  );
}
