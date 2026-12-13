export const SOGH_TABS = ['kalajg', 'fandalan'] as const;
export type SoghTabType = (typeof SOGH_TABS)[number];

export interface SoghItem {
    id?: number | string;
    title: string;
    thump: string;
    national_code: string | number;
    date: string;
}

export type SoghRows = Record<SoghTabType, SoghItem[]>;