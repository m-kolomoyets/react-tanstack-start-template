import { createFileRoute } from '@tanstack/react-router';
import { getUserExampleQueryOptions } from '@/queries/usersExample';
import { seo } from '@/utils/seo';
import Home from '@/modules/Home';
import ResponsiveLoader from '@/components/ResponsiveLoader';

export const Route = createFileRoute('/')({
    loader({ context }) {
        context.queryClient.prefetchQuery(getUserExampleQueryOptions());
    },
    head() {
        return {
            meta: seo({
                title: 'Home',
                description: 'Welcome to the home page',
            }),
        };
    },
    pendingComponent: ResponsiveLoader,
    wrapInSuspense: true,
    component: Home,
});
