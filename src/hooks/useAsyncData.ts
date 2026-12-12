import { useEffect, useEffectEvent, useState } from "react";
import { getErrorMessage } from "@/utils/getErrorMessage.util";

interface AsyncState<T> {
  key: string | null;
  data: T | null;
  error: string | null;
}

interface AsyncDataOptions {
  keepPreviousData?: boolean;
}

export function useAsyncData<T>(
  key: string | null,
  fetcher: () => Promise<T>,
  { keepPreviousData = false }: AsyncDataOptions = {},
) {
  const [state, setState] = useState<AsyncState<T>>({
    key: null,
    data: null,
    error: null,
  });
  const [reloadCount, setReloadCount] = useState(0);

  const requestKey = key === null ? null : `${key}#${reloadCount}`;

  if (requestKey === null && state.key !== null) {
    setState({ key: null, data: null, error: null });
  }

  const runFetcher = useEffectEvent(fetcher);

  useEffect(() => {
    if (requestKey === null) return;
    let cancelled = false;

    runFetcher()
      .then((data) => {
        if (!cancelled) setState({ key: requestKey, data, error: null });
      })
      .catch((err) => {
        console.error("Async data error:", err);
        if (!cancelled) {
          setState({
            key: requestKey,
            data: null,
            error: getErrorMessage(err),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [requestKey]);

  const isCurrent = requestKey !== null && state.key === requestKey;
  const showData = isCurrent || (keepPreviousData && requestKey !== null);

  return {
    data: showData ? state.data : null,
    error: isCurrent ? state.error : null,
    isLoading: requestKey !== null && !isCurrent,
    retry: () => setReloadCount((c) => c + 1),
  };
}
