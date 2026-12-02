import React from 'react';
import { useRouter } from 'expo-router';
import { Brand, Button, Card, Screen, Txt } from '@/ui';
export default function Auth() { const r = useRouter(); return <Screen back title="Account"><Brand /><Card><Txt size={25} weight="800">Your ownership, anywhere.</Txt><Txt muted>Google, Apple and email account synchronization require configured identity providers. They are not enabled in this build.</Txt></Card><Button label="Continue as guest" onPress={() => r.dismissTo('/(tabs)/profile')}/></Screen>; }
