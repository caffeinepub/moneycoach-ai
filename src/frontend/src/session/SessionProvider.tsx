import { createContext, useContext, type ReactNode } from 'react';
import { useAnonymousSession } from './useAnonymousSession';

interface SessionContextValue {
    sessionId: string | null;
    isInitializing: boolean;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
    const { sessionId, isInitializing } = useAnonymousSession();

    return <SessionContext.Provider value={{ sessionId, isInitializing }}>{children}</SessionContext.Provider>;
}

export function useSession() {
    const context = useContext(SessionContext);
    if (!context) {
        throw new Error('useSession must be used within SessionProvider');
    }
    return context;
}
