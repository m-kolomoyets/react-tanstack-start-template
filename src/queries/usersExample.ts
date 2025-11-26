import { queryOptions } from '@tanstack/react-query';
import { getUserExample } from '@/api/usersExample';

export const USERS_QUERY_KEYS = {
    all: ['users'] as const,
    example() {
        return [...USERS_QUERY_KEYS.all, 'example'] as const;
    },
};

export const getUserExampleQueryOptions = () => {
    return queryOptions({
        queryKey: USERS_QUERY_KEYS.example(),
        queryFn: getUserExample,
    });
};
