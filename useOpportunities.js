import { useCallback, useEffect, useState } from 'react';
import { listOpportunities } from '../services/opportunities';

export function useOpportunities() {
  const [state, setState] = useState({ data: [], loading: true, error: null });
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    listOpportunities()
      .then((data) => live && setState({ data, loading: false, error: null }))
      .catch((error) => live && setState({ data: [], loading: false, error }));
    return () => { live = false; };
  }, [tick]);

  return { ...state, reload };
}
