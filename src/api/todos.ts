import { httpJsonServer } from './@http';

export type Todo = {
    id: number;
    title: string;
    completed: boolean;
};

export type CreateTodoRequest = Pick<Todo, 'title'>;

export type UpdateTodoRequest = Pick<Todo, 'id' | 'title' | 'completed'>;

export type MarkTodoAsCompletedRequest = Pick<Todo, 'id' | 'completed'>;

export const getTodos = async () => {
    const response = await httpJsonServer.get<Todo[]>('todos');

    return response.json();
};

export const getTodo = async (id: number) => {
    const response = await httpJsonServer.get<Todo>(`todos/${id}`);

    return response.json();
};

export const createTodos = async (todos: CreateTodoRequest[]) => {
    const newTodos = todos.map(({ title }, index) => {
        return {
            title,
            completed: false,
            id: Date.now() + index,
        };
    });

    await httpJsonServer.post('todos', { json: newTodos });

    return newTodos;
};

export const updateTodo = async (data: UpdateTodoRequest) => {
    const response = await httpJsonServer.put(`todos/${data.id}`, {
        json: {
            title: data.title,
        },
    });

    return response.json();
};

export const markTodoAsCompleted = async (data: MarkTodoAsCompletedRequest) => {
    const response = await httpJsonServer.patch(`todos/${data.id}`, { json: { completed: data.completed } });

    return response.json();
};

export const deleteTodo = async (id: number) => {
    await httpJsonServer.delete(`todos/${id}`);
};
