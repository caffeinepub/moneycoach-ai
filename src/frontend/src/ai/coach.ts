import { COACH_CHAT_PROMPT, substitutePlaceholders } from './prompts';

const COACH_RESPONSES = [
    {
        keywords: ['help', 'advice', 'what should', 'how can'],
        response: (habits: string[], total: number, category: string) => {
            if (total === 0) {
                return "Start by tracking every expense for a week—even small ones! You'll be surprised what you discover. Once I see your patterns, I can give you personalized tips.";
            }
            if (habits.length > 0) {
                return `Based on your ${habits[0].toLowerCase()}, try this: set a daily spending limit and check it each morning. Small awareness creates big change. You've got this!`;
            }
            return `You're spending most on ${category}. Ask yourself: is this aligned with what matters most to you? One tip: before buying, wait 10 minutes and see if you still want it.`;
        },
    },
    {
        keywords: ['save', 'saving', 'budget'],
        response: (habits: string[], total: number) => {
            return `Great question! Start simple: try the 50/30/20 rule—50% needs, 30% wants, 20% savings. This week, you spent ₹${total}. Can you identify one 'want' to skip next week? That's your first saving!`;
        },
    },
    {
        keywords: ['why', 'reason', 'understand'],
        response: (habits: string[]) => {
            if (habits.length > 0) {
                return `You're asking the right question! ${habits[0]} often happens because of emotional triggers—stress, boredom, or social pressure. Notice what you're feeling next time you want to spend. Awareness is the first step to change.`;
            }
            return "Understanding your 'why' is powerful! Most spending is emotional, not logical. Next time you buy something, pause and ask: 'What am I really looking for?' Often it's comfort, connection, or control—and there are cheaper ways to get those!";
        },
    },
    {
        keywords: ['stop', 'control', 'impulse'],
        response: () => {
            return "Impulse spending is tough! Try this: when you want to buy something, take a photo instead of buying it. Review your photos weekly. You'll find most impulses fade. For things you still want, budget for them intentionally.";
        },
    },
];

export function generateCoachResponse(
    userMessage: string,
    habits: string[],
    weeklyTotal: number,
    topCategory: string
): string {
    const lowerMessage = userMessage.toLowerCase();

    // Find matching response template
    for (const template of COACH_RESPONSES) {
        if (template.keywords.some(keyword => lowerMessage.includes(keyword))) {
            return template.response(habits, weeklyTotal, topCategory);
        }
    }

    // Default empathetic response
    if (habits.length > 0) {
        return `I hear you. Managing money is challenging! Based on your patterns, I'd suggest focusing on one small change: be extra mindful when ${habits[0].toLowerCase()}. Track how you feel before spending. You'll start making choices that feel better long-term.`;
    }

    return `That's a great question! Here's my advice: focus on progress, not perfection. This week you spent ₹${weeklyTotal} with most going to ${topCategory}. Pick one category to be more mindful about. Small steps lead to big wins!`;
}
