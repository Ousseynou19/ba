import { useState, useEffect } from 'react';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>(apiCall: () => Promise<T>, dependencies: any[] = []) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchData = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const data = await apiCall();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'An error occurred',
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, dependencies);

  return { ...state, refetch: fetchData };
}

export function useApiMutation<T, P>(
  apiCall: (params: P) => Promise<T>
) {
  const [state, setState] = useState<{
    loading: boolean;
    error: string | null;
  }>({
    loading: false,
    error: null,
  });

  const mutate = async (params: P | [string, any]): Promise<T | null> => {
    setState({ loading: true, error: null });
    
    try {
      let result;
      if (Array.isArray(params)) {
        // Handle update operations with [id, data] format
        const [id, data] = params;
        result = await (apiCall as any)(id, data);
      } else {
        result = await apiCall(params);
      }
      setState({ loading: false, error: null });
      return result;
    } catch (error) {
      setState({
        loading: false,
        error: error instanceof Error ? error.message : 'An error occurred',
      });
      console.error('API Mutation Error:', error);
      return null;
    }
  };

  return { ...state, mutate };
}