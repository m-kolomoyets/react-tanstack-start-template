import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { getPostByIdQueryOptions } from '@/queries/postsExample';
import { usePostDetailsRouterApi } from './hooks/usePostDetailsRouterApi';

const PostDetails: React.FC = () => {
    const { params } = usePostDetailsRouterApi();

    const { data: post } = useSuspenseQuery(getPostByIdQueryOptions(Number(params.postId)));

    return (
        <div>
            <Link to="/posts">Back To Posts</Link>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </div>
    );
};

export default PostDetails;
