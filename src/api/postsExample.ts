import { http } from './@http';

export type Post = {
    id: number;
    title: string;
    body: string;
};

export const getAllPosts = async () => {
    const response = await http.get<Post[]>('posts');

    return response.json();
};

export const getPostById = async (id: number) => {
    const response = await http.get<Post>(`posts/${id}`);

    return response.json();
};
