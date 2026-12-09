"use client";

import React, {
    createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from "react";

export type IntroPhase = "loading" | "closing" | "done";
export type IntroOrigin = { x: number; y: number; w: number };

type Ctx = {
    phase: IntroPhase;
    /** مرکز و عرض لوگوی لودینگ (بر حسب viewport) */
    origin: React.MutableRefObject<IntroOrigin | null>;
    startClosing: (o?: IntroOrigin) => void;
    finish: () => void;
};

const IntroContext = createContext<Ctx | null>(null);

export function IntroProvider({ children, failSafeMs = 12000 }: { children: React.ReactNode; failSafeMs?: number }) {
    const [phase, setPhase] = useState<IntroPhase>("loading");
    const origin = useRef<IntroOrigin | null>(null);

    const startClosing = useCallback((o?: IntroOrigin) => {
        if (o) origin.current = o;
        setPhase((p) => (p === "loading" ? "closing" : p));
    }, []);

    const finish = useCallback(() => setPhase("done"), []);

    // اگر به هر دلیلی لودینگ خبر نداد، صفحه برای همیشه پنهان نماند
    useEffect(() => {
        const t = window.setTimeout(() => setPhase("done"), failSafeMs);
        return () => window.clearTimeout(t);
    }, [failSafeMs]);

    const value = useMemo(() => ({ phase, origin, startClosing, finish }), [phase, startClosing, finish]);
    return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
    const ctx = useContext(IntroContext);
    if (!ctx) throw new Error("useIntro must be used inside <IntroProvider>");
    return ctx;
}
