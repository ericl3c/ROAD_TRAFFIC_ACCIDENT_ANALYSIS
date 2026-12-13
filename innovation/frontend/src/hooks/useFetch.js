import { useEffect, useState } from 'react';
import api from '../services/api.js';

// useFetch('/vehicles', {page: 1}, refreshTick) -> { data, loading, error }
export default function useFetch(url, params = {}, tick = 0) {
  const [state, setState] = useState({ data: null, loading: !!url, error: null });
  const key = JSON.stringify(params);
  useEffect(() => {
    if (!url) return undefined;
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));
    api.get(url, { params: JSON.parse(key) })
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((e) => !cancelled && setState({ data: null, loading: false, error: e.message }));
    return () => { cancelled = true; };
  }, [url, key, tick]);
  return state;
}
