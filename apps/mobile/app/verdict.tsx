import React from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { compare, rupees } from '@realcost/calculation-engine';
import { Button, Card, Line, Screen, Txt } from '@/ui';
import { ComparisonResult } from '@/results';
import { useStore } from '@/store';
export default function Verdict() { const s = useStore(), r = useRouter(), [a, b] = s.pair, c = compare(a.assumptions, b.assumptions); return <Screen back title="Purchase verdict"><ComparisonResult left={a} right={b}/><Card><Txt size={19} weight="700">Why this result?</Txt><Line label="Purchase price difference" value={rupees(Math.abs(a.assumptions.purchase - b.assumptions.purchase))}/><Line label="Expected resale difference" value={rupees(Math.abs(a.assumptions.resale - b.assumptions.resale))}/><Line label="Gross cost difference" value={rupees(Math.abs(c.left.gross - c.right.gross))}/><Line label="Net cost difference" value={rupees(c.difference)} emphasis/><Txt muted>Net cost subtracts resale from all spending. The lower exact net cost wins. Equal net costs produce a tie. Resale estimates are unverified.</Txt></Card><Button label="Share verdict" onPress={() => r.push({ pathname: '/share', params: { kind: 'compare' } })}/><Button label="Save comparison" secondary onPress={() => { s.saveComparison(); Alert.alert('Saved', 'Find your comparison in Profile.'); }}/><Button label="Compare alternatives" secondary onPress={() => r.dismissTo('/(tabs)/compare')}/></Screen>; }
