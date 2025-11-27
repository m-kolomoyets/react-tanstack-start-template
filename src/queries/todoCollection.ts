import type { CreateTodoRequest } from '@/api/todos';
import { queryCollectionOptions } from '@tanstack/query-db-collection';
import { createCollection, createLiveQueryCollection } from '@tanstack/react-db';
import { createTodos, deleteTodo, getTodos, updateTodo } from '@/api/todos';
import { getQueryClient } from './@getQueryClient';

export const TODOS_QUERY_KEYS = {
    all: ['todos'] as const,
    list() {
        return [...TODOS_QUERY_KEYS.all, 'list'] as const;
    },
    details(id: number) {
        return [...TODOS_QUERY_KEYS.all, 'details', id] as const;
    },
};

export const todoCollectionOptions = () => {
    return queryCollectionOptions({
        id: 'todos',
        queryKey: TODOS_QUERY_KEYS.list(),
        queryClient: getQueryClient(),
        queryFn: getTodos,
        getKey(todo) {
            return todo.id;
        },
        // NOTE: No typing for update/insert/delete mutations
        async onInsert({ transaction }) {
            const newTodos = transaction.mutations.map((mutation) => {
                return mutation.changes as CreateTodoRequest;
            });

            await createTodos(newTodos);
        },
        // NOTE: No typing for update/insert/delete mutations
        async onUpdate({ transaction }) {
            const mutation = transaction.mutations[0];

            await updateTodo({
                ...mutation.modified,
                id: mutation.original.id,
            });
        },
        // NOTE: No typing for update/insert/delete mutations
        async onDelete({ transaction }) {
            const idToDelete = transaction.mutations[0].key;

            await deleteTodo(idToDelete);
        },
    });
};

export const todoCollection = createCollection(todoCollectionOptions());

export const todosLiveQueryCollection = () => {
    return createLiveQueryCollection((query) => {
        return query.from({ todos: todoCollection }).where((todo) => {
            return !!todo;
        });
    });
};
