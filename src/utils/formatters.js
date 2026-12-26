export const money = (value) =>
  value.toLocaleString("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  });
export const decimal = (value) =>
  value.toLocaleString("ru-RU", { maximumFractionDigits: 1 });
