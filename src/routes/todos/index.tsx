import { createFileRoute } from '@tanstack/react-router';
import { TODOS_QUERY_KEYS } from '@/queries/todoCollection';
import Todos from '@/modules/Todos';
import ResponsiveLoader from '@/components/ResponsiveLoader';

export const Route = createFileRoute('/todos/')({
    loader({ context }) {
        context.queryClient.prefetchQuery({
            queryKey: TODOS_QUERY_KEYS.list(),
        });
    },
    pendingComponent: ResponsiveLoader,
    wrapInSuspense: true,
    component: Todos,
});
