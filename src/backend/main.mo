import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";

actor {
  type SessionId = Text;
  type Category = { #food; #transport; #shopping; #entertainment; #bills; #other };

  type Expense = {
    id : Nat;
    amount : Nat;
    category : Category;
    timestamp : Time.Time;
  };

  module Expense {
    public func compare(e1 : Expense, e2 : Expense) : Order.Order {
      Nat.compare(e1.id, e2.id);
    };
  };

  type Session = {
    id : SessionId;
    expenses : [Expense];
    lastNudgeTime : ?Time.Time;
  };

  type Insight = {
    weeklyTotal : Nat;
    topCategory : Category;
    habits : [Text];
    aiFeedback : Text;
  };

  let sessions = Map.empty<SessionId, Session>();
  var nextExpenseId = 0;

  // Initialize anonymous session
  public shared ({ caller }) func initializeSession(sessionId : SessionId) : async () {
    if (sessions.containsKey(sessionId)) { Runtime.trap("Session already exists") };
    let newSession : Session = {
      id = sessionId;
      expenses = [];
      lastNudgeTime = null;
    };
    sessions.add(sessionId, newSession);
  };

  // Add expense
  public shared ({ caller }) func addExpense(sessionId : SessionId, amount : Nat, category : Category) : async Expense {
    let expense : Expense = {
      id = nextExpenseId;
      amount;
      category;
      timestamp = Time.now();
    };
    nextExpenseId += 1;

    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        let updatedExpenses = session.expenses.concat([expense]);
        let updatedSession = {
          id = session.id;
          expenses = updatedExpenses;
          lastNudgeTime = session.lastNudgeTime;
        };
        sessions.add(sessionId, updatedSession);
      };
    };
    expense;
  };

  // Get last 7 days' expenses
  public query ({ caller }) func getWeeklyExpenses(sessionId : SessionId) : async [Expense] {
    let oneWeekAgo = Time.now() - (7 * 24 * 60 * 60 * 1_000_000_000);
    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        let filtered = session.expenses.filter(
          func(exp) {
            exp.timestamp >= oneWeekAgo;
          }
        );
        filtered.sort();
      };
    };
  };

  // Calculate stats
  public query ({ caller }) func getStats(sessionId : SessionId) : async Insight {
    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        let expenses = session.expenses;
        let weeklyTotal = expenses.foldLeft(0, func(acc, e) { acc + e.amount });

        let categoryCounts = List.empty<(Category, Nat)>();
        for (expense in expenses.values()) {
          switch (categoryCounts.find(func((cat, _)) { cat == expense.category })) {
            case (?(_, count)) {
              let newCount = count + 1;
              categoryCounts.values().enumerate().forEach(
                func((i, (cat, c))) {
                  if (cat == expense.category) {
                    categoryCounts.put(i, (cat, newCount));
                  };
                }
              );
            };
            case (null) {
              categoryCounts.add((expense.category, 1));
            };
          };
        };

        let topCategory = switch (categoryCounts.first()) {
          case (null) { #other };
          case (?firstCount) {
            categoryCounts.values().foldLeft(firstCount, func(acc, curr) { if (curr.1 > acc.1) { curr } else { acc } }).0;
          };
        };

        {
          weeklyTotal;
          topCategory;
          habits = [];
          aiFeedback = "Keep spending mindfully!";
        };
      };
    };
  };

  public shared ({ caller }) func checkAndSendNudge(sessionId : SessionId) : async ?Text {
    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        let now = Time.now();
        if (shouldNudge(session)) {
          let nudge = "Remember to stay mindful with your expenses!";
          let updatedSession = {
            id = session.id;
            expenses = session.expenses;
            lastNudgeTime = ?now;
          };
          sessions.add(sessionId, updatedSession);
          ?nudge;
        } else {
          null;
        };
      };
    };
  };

  func shouldNudge(session : Session) : Bool {
    let now = Time.now();
    let lastNudgeDay = switch (session.lastNudgeTime) {
      case (null) { 0 };
      case (?time) { time / (24 * 60 * 60 * 1_000_000_000) };
    };
    let today = now / (24 * 60 * 60 * 1_000_000_000);
    today != lastNudgeDay;
  };
};
