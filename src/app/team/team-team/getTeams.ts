"use server";

const API = "https://ishragh.ir/v1/teams";

export type Filters = {
    name: string;
    category: string;
    branch: string;
    field: string;
    level: string;
};

const API_PARAMS: Record<keyof Filters, string> = {
    name: "title",
    category: "idea_type_id",
    branch: "central_id",
    field: "activation_categories_id",
    level: "activation_level_id",
};

async function request(filters: Filters, page: number, limit: number) {
    const params = new URLSearchParams({limit: String(limit), page: String(page)});

    Object.entries(API_PARAMS).forEach(([key, apiKey]) => {
        const value = filters[key as keyof Filters]?.trim();
        if (value) params.set(apiKey, value);
    });

    try {
        const res = await fetch(`${API}?${params}`, {
            headers: {Accept: "application/json", "Accept-Language": "fa"},
            cache: "no-store",
        });
        if (!res.ok) {
            console.error("API ERROR:", res.status);
            return null;
        }

        const json = await res.json();
        const items: any[] = Array.isArray(json?.data?.items)
            ? json.data.items
            : Array.isArray(json?.data)
                ? json.data
                : Array.isArray(json)
                    ? json
                    : [];

        const meta = json?.meta ?? json?.data?.meta ?? json?.data?.pagination ?? json?.data ?? {};
        const total: number | null = typeof meta.total === "number" ? meta.total : null;
        const lastPage: number | null = typeof meta.last_page === "number" ? meta.last_page : null;

        return {items, total, lastPage};
    } catch (error) {
        console.error("Failed to fetch:", error);
        return null;
    }
}

// بار اول: page=1 و limit=12
// دفعه‌های بعد: limit=6 و page از 3 (یعنی آیتم 13 به بعد)
export async function getTeams(filters: Filters, page = 1, limit = 12) {
    const result = await request(filters, page, limit);
    if (!result) return null;

    const {items, total, lastPage} = result;
    let hasMore = false;

    if (total !== null) {
        hasMore = page * limit < total;
    } else if (lastPage !== null) {
        hasMore = page < lastPage;
    } else if (items.length === limit) {
        // API تعداد کل را نمی‌دهد: بررسی می‌کنیم آیتم بعدی وجود دارد یا نه
        const next = await request(filters, page * limit + 1, 1);
        hasMore = (next?.items.length ?? 0) > 0;
    }

    return {items, total, hasMore};
}