import { useState, useRef, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useStats } from '../hooks/useQueries';
import { ArrowLeft, Send, Bot, User } from 'lucide-react';
import { generateCoachResponse } from '../ai/coach';
import { categoryToString } from '../lib/utils';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export default function AICoachScreen() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: "Hi! I'm your AI money coach. Ask me anything about your spending habits, and I'll help you make better financial decisions.",
        },
    ]);
    const [input, setInput] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const { data: stats } = useStats();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isGenerating) return;

        const userMessage = input.trim();
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);

        setIsGenerating(true);

        // Generate AI response
        const weeklyTotal = stats ? Number(stats.weeklyTotal) : 0;
        const topCategory = stats?.topCategory ? categoryToString(stats.topCategory) : 'Other';
        const habits = stats?.habits || [];

        const response = generateCoachResponse(userMessage, habits, weeklyTotal, topCategory);

        setTimeout(() => {
            setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
            setIsGenerating(false);
        }, 500);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="space-y-6 h-[calc(100vh-12rem)]">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/dashboard' })}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">AI Coach</h1>
                    <p className="text-muted-foreground">Get personalized spending advice</p>
                </div>
            </div>

            {/* Chat Container */}
            <Card className="flex-1 flex flex-col h-[calc(100%-5rem)]">
                <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                    <div className="space-y-4">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                {message.role === 'assistant' && (
                                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <Bot className="h-4 w-4 text-primary" />
                                    </div>
                                )}
                                <div
                                    className={`rounded-lg px-4 py-3 max-w-[80%] ${
                                        message.role === 'user'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted text-foreground'
                                    }`}
                                >
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                                </div>
                                {message.role === 'user' && (
                                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                                        <User className="h-4 w-4 text-primary-foreground" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {isGenerating && (
                            <div className="flex gap-3 justify-start">
                                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Bot className="h-4 w-4 text-primary" />
                                </div>
                                <div className="rounded-lg px-4 py-3 bg-muted">
                                    <div className="flex gap-1">
                                        <div className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" />
                                        <div
                                            className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce"
                                            style={{ animationDelay: '0.1s' }}
                                        />
                                        <div
                                            className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce"
                                            style={{ animationDelay: '0.2s' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
                <CardContent className="border-t p-4">
                    <div className="flex gap-2">
                        <Input
                            placeholder="Ask me about your spending habits…"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={isGenerating}
                        />
                        <Button onClick={handleSend} disabled={!input.trim() || isGenerating}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
