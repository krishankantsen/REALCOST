import React, { useEffect, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { catalog, type Product } from '@realcost/calculation-engine';
import { Button, Card, Choices, ErrorText, Field, ProductRow, Screen, Txt } from '@/ui';
import { searchProducts } from '@/api';
import { id, makeScenario, useStore } from '@/store';
export default function Search() { const r = useRouter(), params = useLocalSearchParams(), s = useStore(); const [q, setQ] = useState(''), [debounced, setDebounced] = useState(''), [brand, setBrand] = useState('All'), [url, setUrl] = useState(''), [manual, setManual] = useState(false), [name, setName] = useState(''), [notice, setNotice] = useState(''); useEffect(() => { const timer = setTimeout(() => setDebounced(q.trim()), 250); return () => clearTimeout(timer); }, [q]); const data = useQuery({ queryKey: ['products', debounced], queryFn: ({ signal }) => searchProducts(debounced, signal) }); const pick = (p: Product) => { const months = s.target === 'current' ? s.months : s.pair[0].assumptions.months; const v = makeScenario(p, months); s.setCurrent(v); r.push('/details'); }; const products = (data.data ?? []).filter(p => brand === 'All' || p.brand === brand); return <Screen title="Find a smartphone" back><Field label="Search name or variant" value={q} onChangeText={setQ} placeholder="iPhone, Galaxy, Pixel…" autoFocus={params.url !== '1'}/><Choices values={['All', 'Apple', 'Samsung', 'Google', 'OnePlus', 'Nothing', 'Xiaomi', 'Motorola', 'iQOO', 'Vivo']} value={brand} onChange={setBrand}/><Card><Field label="Shopping URL" value={url} onChangeText={setUrl} autoCapitalize="none" placeholder="https://…"/><Button label="Find matching model" secondary onPress={() => { try {
    const u = new URL(url);
    if (!['http:', 'https:'].includes(u.protocol))
        throw Error();
    const text = decodeURIComponent(u.pathname).toLowerCase().replace(/[^a-z0-9]/g, '');
    const match = [...catalog].sort((a, b) => b.name.length - a.name.length).find(p => text.includes(p.name.toLowerCase().replace(/[^a-z0-9]/g, '')));
    if (match) {
        setQ(match.name);
        setBrand('All');
        setNotice('Matched model name only; merchant price is not imported.');
    }
    else
        setNotice('URL not recognized. Search by name or add manually.');
}
catch {
    setNotice('Enter a valid HTTP or HTTPS shopping URL.');
} }}/>{notice !== '' && <Txt muted>{notice}</Txt>}</Card><Txt weight="700">{data.isPending ? 'Searching…' : `${products.length} models`}</Txt>{data.isError && <><ErrorText message="Unable to load catalog."/><Button label="Retry" onPress={() => void data.refetch()}/></>}{products.map(p => <ProductRow key={p.id} product={p} onPress={() => pick(p)}/>)}{!data.isPending && !data.isError && products.length === 0 && <Txt muted>No matching devices. Add your own below.</Txt>}<Button label="Add a phone manually" secondary onPress={() => setManual(!manual)}/>{manual && <Card><Field label="Model name" value={name} onChangeText={setName} maxLength={80}/><Button label="Continue" disabled={!name.trim()} onPress={() => pick({ id: id(), brand: 'Custom', name: name.trim(), storage: 'Custom', price: 0, resale24: 0, color: '#737D85', source: 'manual' })}/></Card>}</Screen>; }
