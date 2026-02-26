import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetProfitMarginOptions() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, string]>>({
    queryKey: ['profitMarginOptions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProfitMarginOptions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetIvaOptions() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, string]>>({
    queryKey: ['ivaOptions'],
    queryFn: async () => {
      if (!actor) return [];
      const options = await actor.getIvaOptions();
      // Sort options by numeric percentage value in ascending order
      return options.sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]));
    },
    enabled: !!actor && !isFetching,
  });
}
