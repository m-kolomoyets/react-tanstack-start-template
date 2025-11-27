import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { getUserExampleQueryOptions } from '@/queries/usersExample';

const Home: React.FC = () => {
    const { data: user } = useSuspenseQuery(getUserExampleQueryOptions());

    return (
        <div>
            <h1>Hello,&nbsp;{user.name}</h1>
            <ul>
                <li>
                    <Link to="/posts">Go To Posts</Link>
                </li>
                <li>
                    <Link to="/todos">Go To Todos</Link>
                </li>
            </ul>
        </div>
    );
};

export default Home;
