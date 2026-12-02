import { Redirect } from 'expo-router';
import { useStore } from '@/store';
export default function Index() { return <Redirect href={useStore(s => s.onboarded) ? '/(tabs)/discover' : '/onboarding'}/>; }
