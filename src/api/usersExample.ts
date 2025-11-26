import { http } from './@http';

export type User = {
    id: number;
    name: string;
    email: string;
};

export const getUserExample = async () => {
    const response = await http.get<User>('users/1');

    return response.json();
};
