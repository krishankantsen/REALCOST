import React from 'react';
import { useRouter } from 'expo-router';
import { rupees } from '@realcost/calculation-engine';
import { Card, Phone, Screen, Txt } from '@/ui';
import { AssumptionForm } from '@/assumptions';
import { useStore } from '@/store';
export default function Details() { const s = useStore(), r = useRouter(), v = s.current; return <Screen back title="Product details"><Card style={{ alignItems: 'center', paddingVertical: 24 }}><Phone product={v.product} large/><Txt size={26} weight="800">{v.product.name}</Txt><Txt muted>{v.product.brand} · {v.product.storage}</Txt><Txt size={22} weight="700">{v.product.source === 'demo' ? rupees(v.product.price) : 'Manual entry'}</Txt><Txt muted size={12}>{v.product.source === 'demo' ? 'Demonstration reference price' : 'Enter your purchase and resale assumptions'}</Txt></Card><AssumptionForm key={v.product.id} scenario={v} onSave={next => { s.setCurrent(next); if (s.target === 'current') {
    s.record(next);
    r.push('/analysis');
}
else {
    s.setPair(s.target === 'left' ? 0 : 1, next);
    s.setTarget('current');
    r.dismissTo('/(tabs)/compare');
} }}/></Screen>; }
