import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { SessionProvider } from './session/SessionProvider';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppLayout from './components/AppLayout';
import LandingScreen from './pages/LandingScreen';
import DashboardScreen from './pages/DashboardScreen';
import AddExpenseScreen from './pages/AddExpenseScreen';
import AICoachScreen from './pages/AICoachScreen';

const queryClient = new QueryClient();

// Root route with layout
const rootRoute = createRootRoute({
    component: () => <AppLayout />,
});

// Define routes
const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: LandingScreen,
});

const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/dashboard',
    component: DashboardScreen,
});

const addExpenseRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/add-expense',
    component: AddExpenseScreen,
});

const aiCoachRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/ai-coach',
    component: AICoachScreen,
});

// Create router
const routeTree = rootRoute.addChildren([indexRoute, dashboardRoute, addExpenseRoute, aiCoachRoute]);
const router = createRouter({ routeTree });

function App() {
    return (
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <QueryClientProvider client={queryClient}>
                <SessionProvider>
                    <RouterProvider router={router} />
                    <Toaster />
                </SessionProvider>
            </QueryClientProvider>
        </ThemeProvider>
    );
}

export default App;
