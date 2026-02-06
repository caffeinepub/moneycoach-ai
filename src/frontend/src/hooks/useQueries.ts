import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useSession } from '../session/SessionProvider';
import type { Category, Expense, Insight } from '../backend';

export function useWeeklyExpenses() {
    const { actor, isFetching } = useActor();
    const { sessionId } = useSession();

    return useQuery<Expense[]>({
        queryKey: ['weeklyExpenses', sessionId],
        queryFn: async () => {
            if (!actor || !sessionId) return [];
            return actor.getWeeklyExpenses(sessionId);
        },
        enabled: !!actor && !isFetching && !!sessionId,
    });
}

export function useStats() {
    const { actor, isFetching } = useActor();
    const { sessionId } = useSession();

    return useQuery<Insight>({
        queryKey: ['stats', sessionId],
        queryFn: async () => {
            if (!actor || !sessionId) {
                return {
                    weeklyTotal: BigInt(0),
                    topCategory: { __kind__: 'other' } as any,
                    habits: [],
                    aiFeedback: 'Start tracking your expenses to get personalized insights!',
                };
            }
            return actor.getStats(sessionId);
        },
        enabled: !!actor && !isFetching && !!sessionId,
    });
}

export function useAddExpense() {
    const { actor } = useActor();
    const { sessionId } = useSession();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ amount, category }: { amount: number; category: Category }) => {
            if (!actor || !sessionId) throw new Error('Actor or session not available');
            return actor.addExpense(sessionId, BigInt(amount), category);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['weeklyExpenses'] });
            queryClient.invalidateQueries({ queryKey: ['stats'] });
        },
    });
}

export function useCheckNudge() {
    const { actor } = useActor();
    const { sessionId } = useSession();

    return useQuery<string | null>({
        queryKey: ['nudge', sessionId],
        queryFn: async () => {
            if (!actor || !sessionId) return null;
            return actor.checkAndSendNudge(sessionId);
        },
        enabled: !!actor && !!sessionId,
        staleTime: 1000 * 60 * 60, // 1 hour
    });
}
