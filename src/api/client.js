import { products } from "./products";
// Async mock API: no internet or service account needed.
export function request(value, { signal, fail = false } = {}) {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException("Запрос отменён", "AbortError"));
    };
    if (signal?.aborted) {
      reject(new DOMException("Запрос отменён", "AbortError"));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      if (fail)
        reject(new Error("Не удалось загрузить букеты. Попробуйте ещё раз."));
      else resolve(value);
    }, 220);
    signal?.addEventListener("abort", abort, { once: true });
  });
}
export function getProducts(query = "", options = {}) {
  const q = query.trim().toLocaleLowerCase("ru");
  return request(
    products.filter((p) => p.title.toLocaleLowerCase("ru").includes(q)),
    options,
  );
}
export function getProduct(id, options = {}) {
  return request(products.find((p) => p.id === id) || null, options);
}
