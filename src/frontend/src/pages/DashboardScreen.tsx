import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useStats } from '../hooks/useQueries';
import { Plus, MessageCircle, Sparkles, TrendingUp } from 'lucide-react';
import { generateDashboardInsight } from '../ai/insight';
import { categoryToString } from '../lib/utils';

export default function DashboardScreen() {
    const navigate = useNavigate();
    const { data: stats, isLoading } = useStats();

    const weeklyTotal = stats ? Number(stats.weeklyTotal) : 0;
    const topCategory = stats?.topCategory ? categoryToString(stats.topCategory) : 'Other';
    const habits = stats?.habits || [];
    const aiInsight = stats ? generateDashboardInsight(habits, weeklyTotal, topCategory) : '';

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
                <p className="text-muted-foreground">Track your spending and get AI-powered insights</p>
            </div>

            {/* Weekly Summary Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Weekly Summary
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isLoading ? (
                        <div className="text-muted-foreground">Loading...</div>
                    ) : (
                        <>
                            <div>
                                <div className="text-sm text-muted-foreground mb-1">This week you spent:</div>
                                <div className="text-4xl font-bold">₹{weeklyTotal.toLocaleString()}</div>
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Biggest category: <span className="font-medium text-foreground">{topCategory}</span>
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* AI Insight Card */}
            <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        AI Insight
                    </CardTitle>
                    <CardDescription>Personalized advice based on your spending patterns</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="text-muted-foreground">Analyzing your spending...</div>
                    ) : (
                        <p className="text-sm leading-relaxed">{aiInsight}</p>
                    )}
                </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="grid sm:grid-cols-2 gap-4">
                <Button size="lg" onClick={() => navigate({ to: '/add-expense' })} className="h-auto py-4">
                    <Plus className="mr-2 h-5 w-5" />
                    Add Expense
                </Button>
                <Button
                    size="lg"
                    variant="outline"
                    onClick={() => navigate({ to: '/ai-coach' })}
                    className="h-auto py-4"
                >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Ask AI Coach
                </Button>
            </div>
        </div>
    );
}
