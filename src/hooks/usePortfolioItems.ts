import { useEffect, useState } from "react";

// The KB Solutions content site; its portfolio feed is public (CORS: *).
const PORTFOLIO_ITEMS_URL = "https://content.k-b.solutions/api/content/portfolio-items";

export interface CmsImage {
    url: string;
    name: string;
    mime: string;
    size: number;
}

export interface PortfolioItem {
    id: number;
    label: string;
    url: string;
    description: string;
    descriptionLong: string;
    image: CmsImage | null;
}

interface CmsListResponse<T> {
    total: number;
    limit: number;
    offset: number;
    items: T[];
}

export type PortfolioItemsState =
    | { status: "loading"; items: PortfolioItem[] }
    | { status: "success"; items: PortfolioItem[] }
    | { status: "error"; items: PortfolioItem[] };

export function usePortfolioItems(): PortfolioItemsState {
    const [state, setState] = useState<PortfolioItemsState>({ status: "loading", items: [] });

    useEffect(() => {
        const controller = new AbortController();
        fetch(PORTFOLIO_ITEMS_URL, {
            headers: { Accept: "application/json" },
            signal: controller.signal,
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }
                return response.json() as Promise<CmsListResponse<PortfolioItem>>;
            })
            .then((data) => setState({ status: "success", items: data.items ?? [] }))
            .catch((error: unknown) => {
                if (controller.signal.aborted) return;
                console.error("Failed to load portfolio items", error);
                setState({ status: "error", items: [] });
            });
        return () => controller.abort();
    }, []);

    return state;
}
