import { useMemo } from "react";
import { Link } from "react-router-dom";
import { cartTotals } from "../utils/calculations";
import { money } from "../utils/formatters";
import s from "../pages/Commerce.module.css";
import u from "./UI.module.css";
export default function CartSummary({
  items,
  delivery = 0,
  checkoutLink = false,
}) {
  const t = useMemo(() => cartTotals(items), [items]);
  return (
    <aside className={s.summary} aria-label="Сумма заказа">
      <h2>Сумма заказа</h2>
      <dl>
        <div>
          <dt>Букеты ({t.count})</dt>
          <dd>{money(t.subtotal)}</dd>
        </div>
        <div>
          <dt>Скидка {t.discount ? "10%" : ""}</dt>
          <dd>−{money(t.discount)}</dd>
        </div>
        <div>
          <dt>Доставка</dt>
          <dd>{delivery ? money(delivery) : "Бесплатно"}</dd>
        </div>
        <div className={s.total}>
          <dt>Итого</dt>
          <dd>{money(t.total + delivery)}</dd>
        </div>
        <div className={s.tax}>
          <dt>В том числе НДС 20%*</dt>
          <dd>{money(t.vat)}</dd>
        </div>
      </dl>
      <p className={s.small}>
        От 7 000 ₽ на цветы действует скидка 10%. Доставка курьером 350 ₽,
        самовывоз бесплатно.
      </p>
      {checkoutLink && (
        <Link className={u.primary} to="/checkout">
          Перейти к оформлению →
        </Link>
      )}
      <small className={s.small}>
        *Учебный расчёт: НДС включён в цену цветов после скидки. Стоимость
        доставки в расчёт НДС не входит.
      </small>
    </aside>
  );
}
