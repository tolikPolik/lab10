import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { useRequest } from "../hooks/useRequest";
import { getProducts } from "../api/client";
import { validateRange } from "../utils/validators";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import StatusView from "../components/StatusView";
import s from "./CatalogPage.module.css";
import u from "../components/UI.module.css";
export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const filters = {
    q: params.get("q") || "",
    category: params.get("category") || "",
    min: params.get("min") || "",
    max: params.get("max") || "",
    stock: params.get("stock") === "1",
  };
  const query = useDebounce(filters.q, 300);
  const result = useRequest(
    getProducts,
    query,
    params.get("demoError") === "1",
  );
  const rangeError = validateRange(filters.min, filters.max);
  function setFilters(next) {
    const p = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v !== "" && v !== false) p.set(k, k === "stock" ? "1" : v);
    });
    setParams(p, { replace: true });
  }
  const visible = useMemo(() => {
    if (rangeError) return [];
    return (result.data || []).filter(
      (p) =>
        (!filters.category || p.category === filters.category) &&
        (!filters.stock || p.inStock) &&
        (filters.min === "" || p.price >= Number(filters.min)) &&
        (filters.max === "" || p.price <= Number(filters.max)),
    );
  }, [
    result.data,
    filters.category,
    filters.stock,
    filters.min,
    filters.max,
    rangeError,
  ]);
  return (
    <>
      <section id="catalog" className={s.catalog}>
        <div className={s.titleRow}>
          <div>
            <h1>Каталог цветов</h1>
            <p className={u.muted}>
              Букеты на каждый день и для особого случая
            </p>
          </div>
          <span className={s.catalogCount}>{visible.length} букетов</span>
        </div>
        <div className={s.catalogGrid}>
          <Filters
            filters={filters}
            setFilters={setFilters}
            error={rangeError}
            onReset={() => setParams({})}
          />
          <section
            className={s.products}
            aria-label="Букеты"
            aria-busy={result.status === "loading" || query !== filters.q}
          >
            <div className={s.sortRow}>
              <span className={u.muted}>
                {query !== filters.q
                  ? "Ждём окончания ввода…"
                  : "Выберите букет"}
              </span>
            </div>
            <StatusView {...result} empty={!rangeError && !visible.length}>
              {rangeError ? (
                <p className={u.notice}>Исправьте диапазон цены в фильтрах.</p>
              ) : (
                <div className={s.cards}>
                  {visible.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </StatusView>
          </section>
        </div>
      </section>
    </>
  );
}
