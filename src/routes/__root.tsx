import type { QueryClient } from '@tanstack/react-query';
import React from 'react';
import { TanStackDevtools } from '@tanstack/react-devtools';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { seo } from '@/utils/seo';
import DefaultCatchBoundary from '@/components/DefaultCatchBoundary';
import NotFound from '@/components/NotFound';
import appCss from '@/styles/index.css?url';

const TanStackRouterDevtoolsPanel = import.meta.env.DEV
    ? React.lazy(async () => {
          const res = await import('@tanstack/router-devtools');

          return {
              default: res.TanStackRouterDevtoolsPanel,
          };
      })
    : () => {
          return null;
      };

const ReactQueryDevtoolsPanel = import.meta.env.DEV
    ? React.lazy(async () => {
          const res = await import('@tanstack/react-query-devtools');

          return {
              default: res.ReactQueryDevtoolsPanel,
          };
      })
    : () => {
          return null;
      };

const RootComponent: React.FC = () => {
    return (
        <html>
            <head>
                <HeadContent />
            </head>
            <body>
                <Outlet />
                <React.Suspense>
                    <TanStackDevtools
                        plugins={[
                            {
                                name: 'TanStack Query',
                                render: <ReactQueryDevtoolsPanel />,
                            },
                            {
                                name: 'TanStack Router',
                                render: <TanStackRouterDevtoolsPanel />,
                            },
                        ]}
                    />
                </React.Suspense>
                <Scripts />
            </body>
        </html>
    );
};

export const Route = createRootRouteWithContext<{
    queryClient: QueryClient;
}>()({
    head() {
        return {
            meta: [
                {
                    charSet: 'utf-8',
                },
                {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1',
                },
                ...seo({
                    title: 'Tanstack Start Template',
                    description: `Phenomenon Studio Tanstack Start Template`,
                }),
            ],
            links: [
                { rel: 'stylesheet', href: appCss },
                {
                    rel: 'apple-touch-icon',
                    sizes: '180x180',
                    href: '/apple-touch-icon.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '32x32',
                    href: '/favicon-32x32.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '16x16',
                    href: '/favicon-16x16.png',
                },
                { rel: 'manifest', href: '/site.webmanifest', color: '#fffff' },
                { rel: 'icon', href: '/favicon.ico' },
            ],
        };
    },
    errorComponent: DefaultCatchBoundary,
    notFoundComponent: NotFound,
    component: RootComponent,
});
