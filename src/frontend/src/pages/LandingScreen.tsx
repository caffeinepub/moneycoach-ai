import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSession } from '../session/SessionProvider';
import { Sparkles, TrendingDown, Brain } from 'lucide-react';

export default function LandingScreen() {
    const navigate = useNavigate();
    const { sessionId, isInitializing } = useSession();

    const handleStart = () => {
        if (sessionId) {
            navigate({ to: '/dashboard' });
        }
    };

    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6 pt-8">
                <div className="flex justify-center mb-6">
                    <img
                        src="/assets/generated/moneycoach-mark.dim_512x512.png"
                        alt="MoneyCoach AI"
                        className="h-20 w-20 object-contain"
                    />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
                    Free AI Money Coach
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                    Understand why you spend. Spend better.
                </p>
                <div className="pt-4">
                    <Button
                        size="lg"
                        onClick={handleStart}
                        disabled={isInitializing || !sessionId}
                        className="text-lg px-8 py-6 h-auto"
                    >
                        {isInitializing ? 'Initializing...' : 'Start Free (No Login)'}
                    </Button>
                </div>
            </div>

            {/* Hero Image */}
            <div className="max-w-3xl mx-auto">
                <img
                    src="/assets/generated/moneycoach-hero.dim_1600x900.png"
                    alt="MoneyCoach AI Hero"
                    className="w-full h-auto rounded-lg shadow-lg"
                />
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 space-y-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">AI-Powered Insights</h3>
                    <p className="text-sm text-muted-foreground">
                        Get personalized spending insights based on your behavior patterns.
                    </p>
                </Card>
                <Card className="p-6 space-y-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <TrendingDown className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">Track Habits</h3>
                    <p className="text-sm text-muted-foreground">
                        Discover spending patterns you didn't know you had.
                    </p>
                </Card>
                <Card className="p-6 space-y-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">Smart Coaching</h3>
                    <p className="text-sm text-muted-foreground">
                        Chat with your AI coach for personalized money advice.
                    </p>
                </Card>
            </div>
        </div>
    );
}
