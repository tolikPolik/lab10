export function validateRange(min, max) {
  const a = min === "" ? null : Number(min),
    b = max === "" ? null : Number(max);
  if (
    (a !== null && (!Number.isFinite(a) || a < 0)) ||
    (b !== null && (!Number.isFinite(b) || b < 0))
  )
    return "Введите неотрицательную цену.";
  if (a !== null && b !== null && a > b)
    return "Цена «от» не должна быть больше цены «до».";
  return "";
}
export const COMMENT_LIMIT = 200;
export function validateOrder(draft) {
  const e = {};
  if (draft.fullName.trim().length < 2)
    e.fullName = "Укажите имя, не короче 2 символов.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim()))
    e.email = "Укажите email, например name@mail.ru.";
  if (
    !/^\+?[\d\s()-]+$/.test(draft.phone) ||
    !/^\d{10,15}$/.test(draft.phone.replace(/\D/g, ""))
  )
    e.phone = "Введите номер из 10–15 цифр.";
  if (!["courier", "pickup"].includes(draft.deliveryType))
    e.deliveryType = "Выберите способ получения.";
  if (draft.deliveryType === "courier" && draft.address.trim().length < 8)
    e.address = "Укажите улицу, дом и квартиру.";
  if (draft.comment.length > COMMENT_LIMIT)
    e.comment = `Не более ${COMMENT_LIMIT} символов.`;
  return e;
}
