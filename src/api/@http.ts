import ky from 'ky';

export const http = ky.create({
    prefixUrl: import.meta.env.VITE_API_URL,
    timeout: false,
    retry: 0,
});

export const httpJsonServer = ky.create({
    prefixUrl: 'http://localhost:3001',
    timeout: false,
    retry: 0,
});

export const httpPrivate = http.extend({
    credentials: 'include',
    hooks: {
        beforeRequest: [
            (request) => {
                // TODO: @/utils/auth/token.ts
                const token = localStorage.getItem('token');

                if (token) {
                    request.headers.set('Authorization', token);
                }
            },
        ],
        afterResponse: [
            (_request, _options, response) => {
                if (response.status === 401) {
                    // TODO: @/utils/auth/token.ts
                    localStorage.removeItem('token');

                    if (!window.location.pathname.startsWith('/login')) {
                        const loginUrl = new URL(`/login?from=${window.location.pathname}`, origin);
                        window.location.href = loginUrl.origin;
                    }
                }
            },
        ],
    },
});
