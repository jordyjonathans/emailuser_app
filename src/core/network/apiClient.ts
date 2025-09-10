import { QueryClient } from "@tanstack/react-query";
import axios, {
  AxiosError,
  AxiosHeaders,
  AxiosInstance,
  AxiosProgressEvent,
  AxiosRequestConfig,
  AxiosResponse,
  CancelTokenSource,
  InternalAxiosRequestConfig,
} from "axios";
import {
  resetGlobalDialog,
  GlobalDialogTypes,
  showGlobalDialog,
} from "@redux/slices/globalDialog";
import { BASE_URL_API } from "@env";
import { minutesToMs } from "@core/utils/time";
import { store } from "@redux/store";
import { resetApplication } from "@redux/slices/applicationSlice";
import { injectable } from "tsyringe";

export interface Response<T> extends AxiosResponse<T> {}

interface BaseDataParams {
  overrideError?: boolean;
  signal?: AbortSignal;
  uri: URI;
}

export interface FetchDataParams<T> extends BaseDataParams {
  params?: T;
}

export interface DeleteDataParams<T> extends BaseDataParams {
  data?: T;
}

export interface PatchDataParams<T> extends BaseDataParams {
  data: T;
}

export interface PostDataParams<T> extends BaseDataParams {
  data?: T;
  onUploadProgress?: (progress: number) => void;
}

export interface PutDataParams<T> extends BaseDataParams {
  data?: T;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

export const resetAppNavigation = (forceResetApplication: boolean = false) => {
  store.dispatch(resetApplication());
  store.dispatch(resetGlobalDialog());
  queryClient.clear();
};

@injectable()
export class ApiClient {
  private apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: BASE_URL_API,
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      timeout: minutesToMs(2),
    });

    this.apiClient.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        if (config.params) {
          for (const item in config.params) {
            if (item === null) {
              delete config.params[item];
            }
          }
        }
        if (!config.headers) {
          config.headers = new AxiosHeaders();
        }

        config.headers.set("X-KT-Timestamp", String(Date.now()));
        config.headers.set("X-KT-Debug", "0");

        return config;
      },
      (error) => {
        return Promise.reject(new AxiosError(error));
      }
    );

    this.apiClient.interceptors.response.use(
      (response: AxiosResponse) => {
        switch (response.status) {
          case 200:
          case 201:
          case 204:
            return response;
        }
        return Promise.reject(new Error(response.data.message));
      },
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  AXIOS_CONFIG: AxiosRequestConfig = {
    headers: { "Content-Type": "application/json" },
    paramsSerializer: {
      indexes: true,
    },
    withCredentials: true,
  } as const;

  handleOnSuccess = <T>(response: AxiosResponse<T>) => response.data;

  handleOnError = <T>(e: AxiosError<T>, overrideError?: boolean) => {
    switch (e?.status) {
      case 400:
      case 403:
      case 500:
      case 404:
        if (!overrideError) {
          store.dispatch(
            showGlobalDialog({
              type: GlobalDialogTypes.Error,
              message: e.message,
            })
          );
        }
        break;
      default:
        break;
    }
    throw e.response;
  };

  fetchData = <T, D = unknown>({
    overrideError,
    params,
    signal,
    uri,
  }: FetchDataParams<D>) =>
    this.apiClient
      .get<T>(uri, { ...this.AXIOS_CONFIG, params, signal })
      .then(this.handleOnSuccess<T>)
      .catch((e) => {
        this.handleOnError(e, overrideError);
        throw e;
      });

  postData = <T, D = unknown>({
    data,
    onUploadProgress,
    signal,
    uri,
  }: PostDataParams<D>) =>
    this.apiClient
      .post<T>(uri, data, {
        onUploadProgress: ({ loaded, total }: AxiosProgressEvent) => {
          if (total) onUploadProgress?.(Math.round((loaded * 100) / total));
        },
        signal,
        withCredentials: true,
      })
      .then(this.handleOnSuccess<T>);

  putData = <T, D = unknown>({ data, signal, uri }: PutDataParams<D>) =>
    this.apiClient
      .put<T>(uri, data, { ...this.AXIOS_CONFIG, signal })
      .then(this.handleOnSuccess<T>);

  deleteData = <T, D = unknown>({ data, signal, uri }: DeleteDataParams<D>) =>
    this.apiClient
      .delete<T>(uri, { ...this.AXIOS_CONFIG, data, signal })
      .then(this.handleOnSuccess<T>);
}
