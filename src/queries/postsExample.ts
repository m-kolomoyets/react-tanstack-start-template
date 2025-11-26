import { queryOptions } from '@tanstack/react-query';
import { getAllPosts, getPostById } from '@/api/postsExample';

export const POSTS_QUERY_KEYS = {
    all: ['users'] as const,
    list() {
        return [...POSTS_QUERY_KEYS.all, 'list'] as const;
    },
    details(id: number) {
        return [...POSTS_QUERY_KEYS.all, 'details', id] as const;
    },
};

export const getAllPostsQueryOptions = () => {
    return queryOptions({
        queryKey: POSTS_QUERY_KEYS.list(),
        queryFn: getAllPosts,
    });
};

export const getPostByIdQueryOptions = (id: number) => {
    return queryOptions({
        queryKey: POSTS_QUERY_KEYS.details(id),
        queryFn() {
            return getPostById(id);
        },
    });
};
