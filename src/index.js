import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import routesLink from './routesLink.js';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; // ①

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={routesLink} />
        </QueryClientProvider>
    </React.StrictMode>
);
