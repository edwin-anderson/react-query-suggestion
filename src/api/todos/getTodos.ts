import type { AxiosRequestConfig } from "axios";
import type { QueryFunction } from "@tanstack/react-query";
import { api } from "../../lib/api";
import type { TodosListData } from "../../features/todos/types";

export type TodosQueryKey = [
  string,
  {
    completed?: boolean;
    page?: number;
    limit?: number;
    priority?: string;
    dateGte?: string;
    dateLte?: string;
    sort?: string;
    order?: "asc" | "desc";
  }
];

export type TodosResponse = TodosListData;

export const getTodos: QueryFunction<TodosResponse, TodosQueryKey> = async ({
  queryKey,
  signal,
}) => {
  const [path, params] = queryKey;

  const apiPath = `/${path}`;

  const axiosRequestConfig: AxiosRequestConfig = {
    params,
    signal,
  };

  const response = await api.get<{
    success: boolean;
    message: string;
    data: TodosResponse;
  }>(apiPath, axiosRequestConfig);

  return response.data.data;
};
