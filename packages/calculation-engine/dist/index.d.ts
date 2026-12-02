/** All money is represented as integer paise. No EMI principal is counted twice. */
export declare const VERSION = "1.0.0";
export declare const PERIODS: readonly [12, 18, 24, 36];
export type Condition = 'New' | 'Refurbished' | 'Used';
export type Assumptions = {
    purchase: number;
    accessories: number;
    maintenance: number;
    financing: number;
    resale: number;
    months: number;
    condition: Condition;
};
export type Product = {
    id: string;
    brand: string;
    name: string;
    storage: string;
    price: number;
    resale24: number;
    color: string;
    source: 'demo' | 'manual';
};
export declare const MONEY_KEYS: readonly ["purchase", "accessories", "maintenance", "financing", "resale"];
export declare function validate(a: Assumptions): void;
export declare function forecast(a: Assumptions): {
    version: string;
    gross: number;
    net: number;
    monthly: number;
    depreciation: number;
    months: number;
    confidence: "unverified";
};
export declare function compare(a: Assumptions, b: Assumptions): {
    readonly left: {
        version: string;
        gross: number;
        net: number;
        monthly: number;
        depreciation: number;
        months: number;
        confidence: "unverified";
    };
    readonly right: {
        version: string;
        gross: number;
        net: number;
        monthly: number;
        depreciation: number;
        months: number;
        confidence: "unverified";
    };
    readonly difference: number;
    readonly monthlyDifference: number;
    readonly winner: "tie" | "left" | "right";
};
/** Convert an explicitly entered rupee decimal to paise without floating-point multiplication. */
export declare function parseMoney(value: string): number;
export declare function rupees(paise: number): string;
export declare function defaults(p: Product, months?: number): Assumptions;
export declare const catalog: Product[];
