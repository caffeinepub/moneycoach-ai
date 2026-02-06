# Specification

## Summary
**Goal:** Deliver an anonymous (no-login) MoneyCoach AI MVP for tracking expenses, generating rule-based habits, showing an AI insight on the dashboard, and providing an AI coach chat—using minimal session-scoped storage.

**Planned changes:**
- Implement anonymous session initialization on first use and persist/reuse a local session_id (no authentication, no email UI).
- Build LandingScreen with provided title/subtitle and a single “Start Free (No Login)” CTA routing to the dashboard.
- Add backend persistence for Session (session_id only) and Expenses (amount, category, time, date, day_of_week) keyed by session_id.
- Build DashboardScreen to fetch last 7 days of expenses, compute weekly total (₹) and top category, run BehaviourRules, and display an “AI Insight” card; include navigation to Add Expense and Ask AI Coach.
- Create AddExpenseScreen (page or modal) with Amount, Category dropdown (Food/Transport/Shopping/Entertainment/Bills/Other), and auto-filled Date/Time; saving persists and refreshes dashboard stats/insight.
- Implement backend BehaviourRules to output up to 2 deterministic, friendly habit strings for late-night impulse spending, weekend overspending, and category dominance.
- Generate DailyInsightAI using the exact provided prompt with {{DetectedHabits}} substitution and enforce <80 words.
- Create AICoachScreen with chat history and input (placeholder: “Ask me about your spending habits…”) and generate responses using the provided prompt with injected habits + weekly summary context.
- Implement backend NudgeEngine that runs at most once per day per session, detects overspend-in-same-category 3 times, stores nudges, and supports fetching nudges.
- Apply a coherent calm visual theme across screens (avoiding blue/purple) with consistent typography, spacing, cards, and button hierarchy.
- Add and reference generated static image assets from frontend/public/assets/generated (landing hero and app mark), with no backend image-serving endpoints.

**User-visible outcome:** A user can start instantly with no login, add expenses, see a weekly spending summary and friendly AI insight on the dashboard, chat with an AI money coach using their session’s context, and experience a consistent calm-themed UI with a landing hero and app mark.
