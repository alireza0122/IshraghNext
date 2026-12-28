"use client";

import {useState} from "react";
import {Filters, getTeams} from "./getTeams";

export function useLoadMore<T extends { id: string | number }>(
    firstPage: T[],
    initialHasMore: boolean,
    filters: Filters,
) {
    const empty = {source: firstPage, extra: [] as T[], page: 1, hasMore: initialHasMore};
    const [state, setState] = useState(empty);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);

    // با تغییر فیلترها (داده‌ی جدید از سرور) صفحه‌های قبلی کنار گذاشته می‌شوند
    const current = state.source === firstPage ? state : empty;
    const items = [...firstPage, ...current.extra];

    async function loadMore() {
        if (isLoading || !current.hasMore) return;
        setIsLoading(true);
        setError(false);

        try {
            const page = current.page + 1;
            const result = await getTeams(filters, page);
            if (!result) return setError(true);

            const ids = new Set(items.map((t) => t.id));
            const fresh = (result.items as T[]).filter((t) => !ids.has(t.id));

            setState({
                source: firstPage,
                extra: [...current.extra, ...fresh],
                page,
                hasMore: result.hasMore && fresh.length > 0,
            });
        } catch {
            setError(true);
        } finally {
            setIsLoading(false);
        }
    }

    return {items, hasMore: current.hasMore, isLoading, error, loadMore};
}