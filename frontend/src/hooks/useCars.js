import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchCars,
  fetchCarById,
  fetchFilterMeta,
  getRecommendations,
  compareCars,
  sendChatMessage,
  getShortlist,
  addShortlist,
  removeShortlist,
  getSearchHistory,
} from "../services/api.js";

export function useCars(params) {
  return useQuery({
    queryKey: ["cars", params],
    queryFn: () => fetchCars(params),
    keepPreviousData: true,
  });
}

export function useCarDetail(id) {
  return useQuery({
    queryKey: ["car", id],
    queryFn: () => fetchCarById(id),
    enabled: !!id,
  });
}

export function useFilterMeta() {
  return useQuery({
    queryKey: ["filter-meta"],
    queryFn: fetchFilterMeta,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRecommendations() {
  return useMutation({
    mutationFn: (preferences) => getRecommendations(preferences),
  });
}

export function useCompareCars() {
  return useMutation({
    mutationFn: (carIds) => compareCars(carIds),
  });
}

export function useChat() {
  return useMutation({
    mutationFn: ({ message, history }) => sendChatMessage(message, history),
  });
}

export function useShortlist() {
  return useQuery({
    queryKey: ["shortlist"],
    queryFn: getShortlist,
  });
}

export function useAddShortlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ carId, note }) => addShortlist(carId, note),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["shortlist"] }),
  });
}

export function useRemoveShortlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => removeShortlist(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["shortlist"] }),
  });
}

export function useSearchHistory() {
  return useQuery({
    queryKey: ["search-history"],
    queryFn: getSearchHistory,
  });
}
