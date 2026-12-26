import { useEffect, useState } from "react";
export function useRequest(loader, key, fail = false) {
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState({ status: "idle", data: null, error: "" });
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState({ status: "loading", data: null, error: "" });
    loader(key, { signal: controller.signal, fail: fail && retry === 0 })
      .then((data) => {
        if (active) setState({ status: "success", data, error: "" });
      })
      .catch((error) => {
        if (active && error.name !== "AbortError")
          setState({ status: "error", data: null, error: error.message });
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [loader, key, retry, fail]);
  return { ...state, retry: () => setRetry((n) => n + 1) };
}
