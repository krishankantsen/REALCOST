import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Assumptions, type Product, defaults, catalog } from '@realcost/calculation-engine';
export type ThemePreference = 'dark' | 'light' | 'system';
export type Scenario = {
    product: Product;
    assumptions: Assumptions;
    resaleEdited: boolean;
};
export type Expense = {
    id: string;
    label: string;
    amount: number;
    date: string;
};
export type Gear = {
    id: string;
    scenario: Scenario;
    purchaseDate: string;
    warrantyEnd: string;
    expenses: Expense[];
};
export type SavedComparison = {
    id: string;
    left: Scenario;
    right: Scenario;
};
export const id = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
export const makeScenario = (product: Product, months = 24): Scenario => ({ product, assumptions: defaults(product, months), resaleEdited: product.source === 'manual' });
type State = {
    theme: ThemePreference;
    onboarded: boolean;
    months: number;
    current: Scenario;
    pair: [
        Scenario,
        Scenario
    ];
    gear: Gear[];
    recent: Scenario[];
    saved: SavedComparison[];
    target: 'current' | 'left' | 'right';
    setTheme: (v: ThemePreference) => void;
    finish: () => void;
    setMonths: (n: number) => void;
    setCurrent: (s: Scenario) => void;
    setPair: (side: 0 | 1, s: Scenario) => void;
    setTarget: (t: State['target']) => void;
    record: (s: Scenario) => void;
    addGear: (s: Scenario) => string;
    updateGear: (id: string, patch: Partial<Omit<Gear, 'id'>>) => void;
    removeGear: (id: string) => void;
    saveComparison: () => void;
    removeComparison: (id: string) => void;
    clear: () => void;
};
export const useStore = create<State>()(persist((set, get) => ({ theme: 'dark', onboarded: false, months: 24, current: makeScenario(catalog[0]), pair: [makeScenario(catalog[0]), makeScenario(catalog[5])], gear: [], recent: [], saved: [], target: 'current', setTheme: theme => set({ theme }), finish: () => set({ onboarded: true }), setMonths: months => set({ months }), setCurrent: current => set({ current }), setPair: (side, s) => set(state => { const pair: [
        Scenario,
        Scenario
    ] = [...state.pair]; pair[side] = s; const other = side === 0 ? 1 : 0; pair[other] = { ...pair[other], assumptions: { ...pair[other].assumptions, months: s.assumptions.months } }; return { pair }; }), setTarget: target => set({ target }), record: s => set(state => ({ recent: [s, ...state.recent.filter(v => v.product.id !== s.product.id)].slice(0, 8) })), addGear: scenario => { const key = id(); set(s => ({ gear: [{ id: key, scenario, purchaseDate: new Date().toISOString().slice(0, 10), warrantyEnd: '', expenses: [] }, ...s.gear] })); return key; }, updateGear: (key, patch) => set(s => ({ gear: s.gear.map(g => g.id === key ? { ...g, ...patch } : g) })), removeGear: key => set(s => ({ gear: s.gear.filter(g => g.id !== key) })), saveComparison: () => set(s => ({ saved: [{ id: id(), left: s.pair[0], right: s.pair[1] }, ...s.saved].slice(0, 30) })), removeComparison: key => set(s => ({ saved: s.saved.filter(v => v.id !== key) })), clear: () => set({ gear: [], recent: [], saved: [], current: makeScenario(catalog[0]), pair: [makeScenario(catalog[0]), makeScenario(catalog[5])], target: 'current' }) }), { name: 'realcost-v1', storage: createJSONStorage(() => AsyncStorage), partialize: ({ theme, onboarded, months, gear, recent, saved }) => ({ theme, onboarded, months, gear, recent, saved }) }));
