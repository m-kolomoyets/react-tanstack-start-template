import { createFileRoute } from '@tanstack/react-router';
import { getPostByIdQueryOptions } from '@/queries/postsExample';
import { seo } from '@/utils/seo';
import PostDetails from '@/modules/PostDetails';
import ResponsiveLoader from '@/components/ResponsiveLoader';

export const Route = createFileRoute('/posts/$postId/')({
    async loader({ context, params }) {
        return await context.queryClient.ensureQueryData(getPostByIdQueryOptions(Number(params.postId)));
    },
    head({ loaderData }) {
        return {
            meta: seo({
                title: `Posts ${loaderData?.title ? `| ${loaderData.title}` : ''}`.trim(),
                description: loaderData?.body ?? 'No description',
            }),
        };
    },
    pendingComponent: ResponsiveLoader,
    wrapInSuspense: true,
    component: PostDetails,
});
