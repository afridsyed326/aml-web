// src/api/useQueryClient.ts
import {
    useQuery,
    type UseQueryOptions,
    useMutation,
    type UseMutationOptions,
    QueryClient,
} from "@tanstack/react-query";
import apiClient from "./apiClient";

// Generic GET query
export const useApiQuery = <T>(
    key: string | (string | number | boolean)[],
    url: string,
    options?: Omit<UseQueryOptions<T, Error, T>, "queryKey" | "queryFn">
) => {
    return useQuery<T, Error, T>({
        queryKey: Array.isArray(key) ? key : [key],
        queryFn: async () => {
            const { data } = await apiClient.get<T>(url);
            return data;
        },
        ...options,
    });
};

// Generic POST mutation
export const useApiMutation = <T, U>(
    url: string,
    options?: Omit<UseMutationOptions<T, Error, U>, "mutationFn">
) => {
    return useMutation<T, Error, U>({
        mutationFn: async (body: U) => {
            const { data } = await apiClient.post<T>(url, body);
            return data;
        },
        ...options,
    });
};

// Generic PUT mutation
export const useApiPutMutation = <T, U>(
    url: string,
    options?: Omit<UseMutationOptions<T, Error, U>, "mutationFn">
) => {
    return useMutation<T, Error, U>({
        mutationFn: async (body: U) => {
            const { data } = await apiClient.put<T>(url, body);
            return data;
        },
        ...options,
    });
};

// Generic DELETE mutation
export const useApiDeleteMutation = <T = void>(
    url: string,
    options?: Omit<UseMutationOptions<T, Error, void>, "mutationFn">
) => {
    return useMutation<T, Error, void>({
        mutationFn: async () => {
            const { data } = await apiClient.delete<T>(url);
            return data;
        },
        ...options,
    });
};

// Export a singleton QueryClient with default configuration
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            refetchOnWindowFocus: false,
            retry: (failureCount, error: any) => {
                // Don't retry on 4xx errors
                if (
                    error?.response?.status >= 400 &&
                    error?.response?.status < 500
                ) {
                    return false;
                }
                return failureCount < 3;
            },
        },
        mutations: {
            retry: false,
        },
    },
});
