import { useColorScheme } from 'react-native';
import tokens from '../../../packages/design-tokens/tokens.json';
import { useStore } from './store';
export function useTheme() { const mode = useStore(s => s.theme); const system = useColorScheme(); const dark = mode === 'dark' || (mode === 'system' && system !== 'light'); return { ...tokens.colors[dark ? 'dark' : 'light'], dark }; }
