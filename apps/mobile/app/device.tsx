import React, { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { forecast, parseMoney, rupees } from '@realcost/calculation-engine';
import { Button, Card, ErrorText, Field, Line, Phone, Screen, Txt } from '@/ui';
import { id, useStore, type Gear } from '@/store';
function validDate(v: string) { return /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v; }
function DeviceForm({ g }: {
    g: Gear;
}) { const s = useStore(), r = useRouter(), [purchaseDate, setPurchaseDate] = useState(g.purchaseDate), [warranty, setWarranty] = useState(g.warrantyEnd), [price, setPrice] = useState(String(g.scenario.assumptions.purchase / 100)), [name, setName] = useState(''), [amount, setAmount] = useState(''), [error, setError] = useState(''); const expenses = g.expenses.reduce((sum, e) => sum + e.amount, 0), f = forecast(g.scenario.assumptions); const save = () => { try {
    if (!validDate(purchaseDate) || purchaseDate > new Date().toISOString().slice(0, 10) || warranty && !validDate(warranty) || warranty && warranty < purchaseDate)
        throw Error('Enter valid purchase and warranty dates.');
    s.updateGear(g.id, { purchaseDate, warrantyEnd: warranty, scenario: { ...g.scenario, assumptions: { ...g.scenario.assumptions, purchase: parseMoney(price) } } });
    setError('');
    Alert.alert('Saved', 'Device details updated.');
}
catch (e) {
    setError((e as Error).message);
} }; return <Screen back title="Device details"><Card style={{ alignItems: 'center' }}><Phone product={g.scenario.product} large/><Txt size={25} weight="800">{g.scenario.product.name}</Txt><Txt muted>Owned device · recorded locally</Txt></Card><Card><Txt weight="700">Purchase & warranty</Txt><Field label="Purchase date (YYYY-MM-DD)" value={purchaseDate} onChangeText={setPurchaseDate}/><Field label="Purchase price (₹)" keyboardType="decimal-pad" value={price} onChangeText={setPrice}/><Field label="Warranty end (optional YYYY-MM-DD)" value={warranty} onChangeText={setWarranty}/><Button label="Save device details" secondary onPress={save}/></Card><Card><Txt weight="700">Recorded expenses</Txt><Line label="Actual expenses" value={rupees(expenses)}/><Line label="Purchase + recorded expenses" value={rupees(g.scenario.assumptions.purchase + expenses)}/>{g.expenses.map(e => <React.Fragment key={e.id}><Line label={`${e.label} · ${e.date}`} value={rupees(e.amount)}/><Button label={`Remove ${e.label}`} secondary onPress={() => Alert.alert('Remove expense?', e.label, [{ text: 'Cancel' }, { text: 'Remove', style: 'destructive', onPress: () => s.updateGear(g.id, { expenses: s.gear.find(x => x.id === g.id)!.expenses.filter(x => x.id !== e.id) }) }])}/></React.Fragment>)}<Field label="Expense description" value={name} onChangeText={setName} maxLength={80}/><Field label="Amount (₹)" value={amount} onChangeText={setAmount} keyboardType="decimal-pad"/><Button label="Add expense" onPress={() => { try {
    if (!name.trim())
        throw Error('Enter an expense description.');
    const n = parseMoney(amount);
    if (n <= 0)
        throw Error('Amount must be positive.');
    s.updateGear(g.id, { expenses: [...g.expenses, { id: id(), label: name.trim(), amount: n, date: new Date().toISOString().slice(0, 10) }] });
    setName('');
    setAmount('');
    setError('');
}
catch (e) {
    setError((e as Error).message);
} }}/></Card><Card><Txt weight="700">Original forecast (separate from actuals)</Txt><Line label="Estimated net cost" value={rupees(f.net)}/><Line label="Planned duration" value={`${f.months} months`}/><Line label="Current resale" value="Unavailable"/><Txt muted>Recorded expenses are not automatically added to the forecast to avoid double counting.</Txt></Card>{error !== '' && <ErrorText message={error}/>}<Button label="Remove device" danger onPress={() => Alert.alert('Remove device?', 'This removes the local device and its recorded expenses.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Remove', style: 'destructive', onPress: () => { s.removeGear(g.id); r.replace('/(tabs)/gear'); } }])}/></Screen>; }
export default function Device() { const { id: key } = useLocalSearchParams(), g = useStore(s => s.gear.find(x => x.id === key)); return g ? <DeviceForm key={g.id} g={g}/> : <Screen back title="Device not found"><Txt muted>This device may have been removed.</Txt></Screen>; }
