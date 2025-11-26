import { createFileRoute } from '@tanstack/react-router';
import { getAllPostsQueryOptions } from '@/queries/postsExample';
import { seo } from '@/utils/seo';
import Posts from '@/modules/Posts';
import ResponsiveLoader from '@/components/ResponsiveLoader';

export const Route = createFileRoute('/posts/')({
    loader({ context }) {
        context.queryClient.prefetchQuery(getAllPostsQueryOptions());
    },
    head() {
        return {
            meta: seo({
                title: 'Posts',
                description: 'List of posts',
            }),
        };
    },
    pendingComponent: ResponsiveLoader,
    wrapInSuspense: true,
    component: Posts,
});
