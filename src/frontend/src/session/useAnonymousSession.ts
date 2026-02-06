import { useState, useEffect } from 'react';
import { useActor } from '../hooks/useActor';

const SESSION_KEY = 'moneycoach_session_id';

function generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

export function useAnonymousSession() {
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [isInitializing, setIsInitializing] = useState(true);
    const { actor, isFetching } = useActor();

    useEffect(() => {
        async function initSession() {
            try {
                // Check for existing session
                let existingSessionId = localStorage.getItem(SESSION_KEY);

                if (!existingSessionId) {
                    // Create new session
                    existingSessionId = generateSessionId();
                    localStorage.setItem(SESSION_KEY, existingSessionId);

                    // Initialize session in backend
                    if (actor && !isFetching) {
                        try {
                            await actor.initializeSession(existingSessionId);
                        } catch (error) {
                            // Session might already exist, that's okay
                            console.log('Session initialization note:', error);
                        }
                    }
                }

                setSessionId(existingSessionId);
            } catch (error) {
                console.error('Failed to initialize session:', error);
            } finally {
                setIsInitializing(false);
            }
        }

        if (actor && !isFetching) {
            initSession();
        }
    }, [actor, isFetching]);

    return { sessionId, isInitializing };
}
