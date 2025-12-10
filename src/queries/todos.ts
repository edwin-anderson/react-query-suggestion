import { queryOptions } from '@tanstack/react-query';
import type { TodosQueryKey } from '../api/todos/getTodos';
import { getTodos } from '../api/todos/getTodos';

export type GetTodosParams = {
  completed?: boolean;
  limit?: number;
  page?: number;
  priority?: string;
  dateGte?: string;
  dateLte?: string;
  sort?: string;
  order?: 'asc' | 'desc';
};

export const todosKeys = {
  all: ['todos'] as const,
  list: (params: GetTodosParams): TodosQueryKey => ['todos', params],
};

export const todosOptions = (params: Partial<GetTodosParams> = {}) => {
  const {
    completed,
    limit = 10,
    page = 1,
    priority,
    dateGte,
    dateLte,
    sort,
    order = 'asc',
  } = params;

  return queryOptions({
    queryKey: todosKeys.list({ completed, limit, page, priority, dateGte, dateLte, sort, order }),
    queryFn: getTodos,
    placeholderData: (previousData) => previousData,
    staleTime: 30 * 1000,
  });
};
