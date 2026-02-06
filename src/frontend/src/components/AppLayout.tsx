import { Outlet } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export default function AppLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8">
                <Outlet />
            </main>
            <footer className="w-full border-t border-border py-6 mt-auto">
                <div className="max-w-4xl mx-auto px-4 text-center text-sm text-muted-foreground">
                    © 2026. Built with <Heart className="inline h-3 w-3 text-red-500 fill-red-500" /> using{' '}
                    <a
                        href="https://caffeine.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-foreground transition-colors"
                    >
                        caffeine.ai
                    </a>
                </div>
            </footer>
        </div>
    );
}
