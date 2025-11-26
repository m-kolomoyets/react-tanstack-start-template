import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { getAllPostsQueryOptions } from '@/queries/postsExample';

const Posts: React.FC = () => {
    const { data: posts } = useSuspenseQuery(getAllPostsQueryOptions());

    return (
        <div>
            <h1>Posts</h1>
            <Link to="/">Back To Home</Link>
            <ul>
                {posts.map((post) => {
                    return (
                        <li key={post.id}>
                            <Link to="/posts/$postId" params={{ postId: post.id.toString() }}>
                                {post.title}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default Posts;
