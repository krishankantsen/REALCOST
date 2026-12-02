import React from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Screen } from '@/ui';
import { Result } from '@/results';
import { useStore } from '@/store';
export default function Analysis() { const s = useStore(), r = useRouter(); return <Screen back title="Ownership analysis"><Result scenario={s.current}/><Button label="Edit assumptions" secondary onPress={() => r.push('/assumptions')}/><Button label="Compare another phone →" onPress={() => { s.setPair(0, s.current); s.setTarget('right'); r.push('/search'); }}/><Button label="Save to My Gear" secondary onPress={() => Alert.alert('Add to My Gear?', 'Save this as a device you own, then edit its purchase date and actual expenses.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Save', onPress: () => { const key = s.addGear(s.current); r.push({ pathname: '/device', params: { id: key } }); } }])}/><Button label="Share result" secondary onPress={() => r.push({ pathname: '/share', params: { kind: 'analysis' } })}/></Screen>; }
