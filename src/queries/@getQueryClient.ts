import { defaultShouldDehydrateQuery, isServer, MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { ONE_MINUTE } from '@/constants';
import { mutationErrorHandler, queryErrorHandler } from '@/utils/auth/errorHandler';

export const makeQueryClient = () => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
                refetchOnWindowFocus: false,
                staleTime: 5 * ONE_MINUTE,
            },
            mutations: {
                retry: false,
            },
            dehydrate: {
                shouldDehydrateQuery(query) {
                    return defaultShouldDehydrateQuery(query) || query.state.status === 'pending';
                },
                shouldRedactErrors() {
                    return false;
                },
            },
        },
        queryCache: new QueryCache({
            onError: queryErrorHandler,
        }),
        mutationCache: new MutationCache({
            onError: mutationErrorHandler,
        }),
    });
};

let browserQueryClient: QueryClient | undefined = undefined;

export const getQueryClient = () => {
    if (isServer) {
        return makeQueryClient();
    } else {
        if (!browserQueryClient) {
            browserQueryClient = makeQueryClient();
        }

        return browserQueryClient;
    }
};
