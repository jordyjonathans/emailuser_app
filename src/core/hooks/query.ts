import { useEffect, useMemo, useRef } from "react";

import type {
  QueryFunctionContext,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
} from "@tanstack/react-query";
import {
  useMutation as useMutationTS,
  useQuery as useQueryTS,
} from "@tanstack/react-query";

import type { Response } from "@core/network/apiClient";
import { useThrottledEffect } from "./throttledEffect";

type QueryFunction<
  T = unknown,
  TQueryKey extends QueryKey = QueryKey,
  TPageParam = never
> = (
  context: QueryFunctionContext<TQueryKey, TPageParam>,
  overrideError?: boolean
) => T | Promise<T>;

export type QueryOptions<TQueryFnData, TError> = Omit<
  UseQueryOptions<TQueryFnData, TError>,
  "queryKey" | "queryFn"
>;

type MutationFunction<TData = unknown, TVariables = unknown> = (
  variables: TVariables,
  signal: AbortSignal
) => Promise<TData>;

export type MutationOptions<TData, TError, TVariables> = Omit<
  UseMutationOptions<TData, TError, TVariables>,
  "mutationFn"
>;

export const useQuery = <TQueryFnData, TError = Response<TQueryFnData>>(
  queryKey: (string | number)[],
  queryFn: QueryFunction<TQueryFnData>,
  options?: QueryOptions<TQueryFnData, TError> & {
    onError?: (error: unknown) => void;
    onSuccess?: (data: TQueryFnData) => void;
  }
) => {
  const query = useQueryTS<TQueryFnData, TError>({
    queryKey,
    queryFn,
    ...options,
  });

  useThrottledEffect(
    () => {
      if (query.isError && options?.onError) options.onError(query.error);
    },
    [query.error, query.isError],
    1_000
  );

  useThrottledEffect(
    () => {
      if (query.isSuccess && options?.onSuccess) options.onSuccess(query.data);
    },
    [query.data, query.isSuccess],
    1_000
  );

  return useMemo(() => ({ ...query }), [query]);
};

export const useMutation = <TData, TVariables, TError = Response<TData>>(
  mutationFn: MutationFunction<TData, TVariables>,
  options?: MutationOptions<TData, TError, TVariables>
): UseMutationResult<TData, TError, TVariables> => {
  const abortControllerRef = useRef<AbortController>(new AbortController());

  const mutation = useMutationTS<TData, TError, TVariables>({
    mutationFn: (variables) =>
      mutationFn(variables, abortControllerRef.current.signal),
    ...options,
  });

  useEffect(() => {
    return () => {
      if (mutation.isPending) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        abortControllerRef.current.abort();
        mutation.reset();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return useMemo(() => ({ ...mutation }), [mutation]);
};
