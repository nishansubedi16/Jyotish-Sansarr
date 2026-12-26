import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { premiumApi } from "../services/services.ts";
import { ApiError } from "../services/client.ts";
import type { PlanId, Subscription } from "../types/api.ts";
import { useAuth } from "./AuthContext.tsx";

export const PLANS: Record<PlanId, { en: string; ne: string; price: number; days: number }> = {
  monthly: { en: "Monthly", ne: "मासिक", price: 299, days: 30 },
  yearly: { en: "Yearly", ne: "वार्षिक", price: 2499, days: 365 },
};

interface PremiumState {
  subscription: Subscription | null;
  isPremium: boolean;
  subscribe: (plan: PlanId) => Promise<void>;
  cancel: () => Promise<void>;
}

const PremiumContext = createContext<PremiumState | null>(null);

// Until the backend has the /premium routes (404), the plan is only kept in this browser tab.
const demoSubscription = (plan: PlanId): Subscription => ({
  plan,
  status: "active",
  startedAt: new Date().toISOString(),
  endsAt: new Date(Date.now() + PLANS[plan].days * 864e5).toISOString(),
});

export function PremiumProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      return;
    }
    premiumApi.mine().then((d) => setSubscription(d.subscription)).catch(() => setSubscription(null));
  }, [user]);

  const subscribe = useCallback(async (plan: PlanId) => {
    try {
      setSubscription((await premiumApi.subscribe(plan)).subscription);
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) setSubscription(demoSubscription(plan));
      else throw e;
    }
  }, []);

  const cancel = useCallback(async () => {
    try {
      setSubscription((await premiumApi.cancel()).subscription);
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) setSubscription((s) => (s ? { ...s, status: "cancelled" } : s));
      else throw e;
    }
  }, []);

  const isPremium = !!subscription && subscription.status !== "expired" && new Date(subscription.endsAt) > new Date();
  const value = useMemo(() => ({ subscription, isPremium, subscribe, cancel }), [subscription, isPremium, subscribe, cancel]);
  return <PremiumContext.Provider value={value}>{children}</PremiumContext.Provider>;
}

export function usePremium(): PremiumState {
  const ctx = useContext(PremiumContext);
  if (!ctx) throw new Error("usePremium must be used inside PremiumProvider");
  return ctx;
}
