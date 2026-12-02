import React from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/ui';
import { AssumptionForm } from '@/assumptions';
import { useStore } from '@/store';
export default function Assumptions() { const r = useRouter(), s = useStore(), { side } = useLocalSearchParams(); const index = side === 'left' ? 0 : side === 'right' ? 1 : null; return <Screen back title="Edit assumptions"><AssumptionForm scenario={index === null ? s.current : s.pair[index]} fixedPeriod={index !== null} button="Apply assumptions" onSave={next => { if (index === null) {
    s.setCurrent(next);
    s.record(next);
}
else
    s.setPair(index, next); r.back(); }}/></Screen>; }
