import { useQuery } from '@tanstack/react-query';
import type { GetTodosParams } from '../../queries/todos';
import { todosOptions } from '../../queries/todos';
import type { Todo } from './types';

type UseGetTodosReturn = {
  todos: Todo[];
  totalTodos: number;
  hasNextPage: boolean;
  nextPage: number | null;
  isFetching: boolean;
  error: Error | null;
};

export const useGetTodos = (
  params: Partial<GetTodosParams> = {}
): UseGetTodosReturn => {
  const { data, error, isFetching } = useQuery(todosOptions(params));

  return {
    todos: data?.todos ?? [],
    totalTodos: data?.totalTodos ?? 0,
    hasNextPage: data?.hasNextPage ?? false,
    nextPage: data?.nextPage ?? null,
    isFetching,
    error,
  };
};
