import React from 'react';
import { useLiveQuery } from '@tanstack/react-db';
import { Todo } from '@/api/todos';
import { todoCollection } from '@/queries/todoCollection';

const Todos: React.FC = () => {
    const inputRef = React.useRef<React.ComponentRef<'input'>>(null);

    const query = useLiveQuery((query) => {
        return query.from({ todos: todoCollection }).where((todo) => {
            return !!todo;
        });
    });

    return (
        <div>
            <h1>Todos</h1>
            <div>
                <input type="text" />
                <button
                    onClick={() => {
                        // NOTE: No typing for update/insert/delete mutations
                        todoCollection.insert({
                            title: inputRef.current?.value ?? 'new Todo',
                        } as Todo);

                        if (inputRef.current) {
                            inputRef.current.value = '';
                        }
                    }}
                >
                    Add Todo
                </button>
            </div>
            <ul>
                {query?.data?.map((todo) => {
                    return (
                        <li key={todo.id}>
                            {todo.title} <span>{todo.completed ? '✅' : '❌'}</span>
                            <button
                                onClick={() => {
                                    todoCollection.update(todo.id, (draft) => {
                                        draft.completed = !todo.completed;
                                    });
                                }}
                            >
                                Mark as completed
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default Todos;
