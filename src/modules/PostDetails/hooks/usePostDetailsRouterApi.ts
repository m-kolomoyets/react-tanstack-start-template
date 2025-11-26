import { getRouteApi } from '@tanstack/react-router';

const postDetailsRouterApi = getRouteApi('/posts/$postId/');

export const usePostDetailsRouterApi = () => {
    const navigate = postDetailsRouterApi.useNavigate();
    const params = postDetailsRouterApi.useParams();

    return {
        navigate,
        params,
    };
};
