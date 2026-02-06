import { DAILY_INSIGHT_PROMPT, substitutePlaceholders } from './prompts';

const INSIGHT_TEMPLATES = [
    {
        condition: (habits: string[], total: number) => habits.length === 0 && total === 0,
        response: "You haven't tracked any expenses yet. Start adding your spending to get personalized insights and discover your money habits!",
    },
    {
        condition: (habits: string[], total: number) => habits.length === 0 && total > 0,
        response: "Great start! You're tracking your spending. Keep it up for a few more days and I'll spot patterns to help you spend smarter.",
    },
    {
        condition: (habits: string[], total: number) => habits.some(h => h.includes('Late-night')),
        response: "Late-night spending often happens when we're tired and our willpower is low. Try setting a 'no-spend' time after 8 PM, or keep a list of things you want to buy and review it the next morning. You might find you don't need them after all!",
    },
    {
        condition: (habits: string[], total: number) => habits.some(h => h.includes('Weekend')),
        response: "Weekend spending spikes are common—we're relaxed and social! Try planning one free weekend activity each week, like a picnic or home movie night. You'll still have fun while keeping more money in your pocket.",
    },
    {
        condition: (habits: string[], total: number) => habits.some(h => h.includes('Heavy spending')),
        response: (habits: string[]) => {
            const categoryMatch = habits.find(h => h.includes('Heavy spending'))?.match(/on (.+)/);
            const category = categoryMatch ? categoryMatch[1] : 'this category';
            return `You're spending a lot on ${category}. This isn't bad—it might be important to you! But ask yourself: does each purchase bring real value? Try the 24-hour rule: wait a day before buying non-essentials.`;
        },
    },
];

export function generateDashboardInsight(habits: string[], weeklyTotal: number, topCategory: string): string {
    // Find matching template
    for (const template of INSIGHT_TEMPLATES) {
        if (template.condition(habits, weeklyTotal)) {
            if (typeof template.response === 'function') {
                return truncateToWordLimit(template.response(habits), 80);
            }
            return truncateToWordLimit(template.response, 80);
        }
    }

    // Default insight with habits
    const prompt = substitutePlaceholders(DAILY_INSIGHT_PROMPT, {
        DetectedHabits: habits,
    });

    // Generate a generic but helpful response
    const defaultResponse = habits.length > 0
        ? `I noticed ${habits[0].toLowerCase()}. This is a common pattern! Small changes can make a big difference. Try being more mindful of when and why you spend, and you'll naturally make better choices.`
        : "Keep tracking your expenses! The more data I have, the better insights I can provide to help you understand and improve your spending habits.";

    return truncateToWordLimit(defaultResponse, 80);
}

function truncateToWordLimit(text: string, maxWords: number): string {
    const words = text.split(/\s+/);
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(' ') + '...';
}
