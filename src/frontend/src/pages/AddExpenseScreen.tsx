import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAddExpense } from '../hooks/useQueries';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Category } from '../backend';

const categories = [
    { value: 'food', label: 'Food' },
    { value: 'transport', label: 'Transport' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'bills', label: 'Bills' },
    { value: 'other', label: 'Other' },
];

export default function AddExpenseScreen() {
    const navigate = useNavigate();
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<string>('');
    const addExpenseMutation = useAddExpense();

    const currentDate = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
    const currentTime = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!amount || !category) {
            toast.error('Please fill in all fields');
            return;
        }

        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            toast.error('Please enter a valid amount');
            return;
        }

        try {
            await addExpenseMutation.mutateAsync({
                amount: Math.round(amountNum),
                category: Category[category as keyof typeof Category],
            });
            toast.success('Expense added successfully!');
            navigate({ to: '/dashboard' });
        } catch (error) {
            toast.error('Failed to add expense');
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/dashboard' })}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Add Expense</h1>
                    <p className="text-muted-foreground">Track a new expense</p>
                </div>
            </div>

            {/* Form Card */}
            <Card>
                <CardHeader>
                    <CardTitle>Expense Details</CardTitle>
                    <CardDescription>Enter the amount and category for this expense</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="amount">Amount (₹)</Label>
                            <Input
                                id="amount"
                                type="number"
                                placeholder="0"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                min="0"
                                step="1"
                                className="text-lg"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select value={category} onValueChange={setCategory}>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat.value} value={cat.value}>
                                            {cat.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Date</Label>
                                <div className="text-sm text-muted-foreground bg-muted px-3 py-2 rounded-md">
                                    {currentDate}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Time</Label>
                                <div className="text-sm text-muted-foreground bg-muted px-3 py-2 rounded-md">
                                    {currentTime}
                                </div>
                            </div>
                        </div>

                        <Button type="submit" className="w-full" size="lg" disabled={addExpenseMutation.isPending}>
                            <Save className="mr-2 h-5 w-5" />
                            {addExpenseMutation.isPending ? 'Saving...' : 'Save Expense'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
