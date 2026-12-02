import React, { useRef, useState } from 'react';
import { Alert, PixelRatio, Platform, Share, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { compare, forecast, rupees } from '@realcost/calculation-engine';
import { Button, Choices, Phone, Screen, Txt } from '@/ui';
import { useStore } from '@/store';
export default function ShareScreen() { const s = useStore(), { kind } = useLocalSearchParams(), [format, setFormat] = useState<'Story' | 'Square' | 'Landscape'>('Story'), [busy, setBusy] = useState(false); const ref = useRef<View>(null); const c = compare(s.pair[0].assumptions, s.pair[1].assumptions), f = forecast(s.current.assumptions), isCompare = kind === 'compare'; const headline = isCompare ? `${rupees(c.monthlyDifference)}/mo difference` : `${rupees(f.monthly)}/mo`; const name = isCompare ? `${s.pair[0].product.name} vs ${s.pair[1].product.name}` : s.current.product.name; const detail = isCompare ? `${rupees(c.difference)} total difference · ${c.left.months} months` : `${rupees(f.net)} net cost · ${f.months} months`; const message = `REALCOST — ${name}\n${headline}\n${detail}\nUnverified estimate. Economic cost, not EMI.`; const aspect = format === 'Story' ? 9 / 16 : format === 'Square' ? 1 : 16 / 9; const image = async () => { setBusy(true); try {
    if (Platform.OS === 'web' || !await Sharing.isAvailableAsync() || !ref.current)
        throw Error('Image sharing is unavailable on this device. Use text sharing instead.');
    const width = format === 'Landscape' ? 1200 : 1080;
    const uri = await captureRef(ref.current, { format: 'png', quality: 1, width: width / PixelRatio.get(), height: Math.round(width / aspect) / PixelRatio.get() });
    await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: 'Share REALCOST result' });
}
catch (e) {
    Alert.alert('Unable to share image', (e as Error).message);
}
finally {
    setBusy(false);
} }; return <Screen back title="Share your result"><Choices values={['Story', 'Square', 'Landscape'] as const} value={format} onChange={setFormat}/><View ref={ref} collapsable={false} style={{ backgroundColor: '#101214', borderRadius: 16, aspectRatio: aspect, padding: format === 'Landscape' ? 12 : 20, justifyContent: 'space-evenly', overflow: 'hidden' }}><Txt style={{ color: '#B7F96C' }} weight="800" size={format === 'Landscape' ? 13 : 20}>◈ REALCOST</Txt>{format !== 'Landscape' && <View style={{ alignItems: 'center' }}><Phone product={isCompare ? s.pair[0].product : s.current.product}/></View>}<Txt weight="700" size={format === 'Landscape' ? 14 : 20} style={{ color: '#F4F6F5' }}>{name}</Txt><Txt size={format === 'Landscape' ? 23 : 32} weight="800" style={{ color: '#B7F96C' }}>{headline}</Txt><Txt size={format === 'Landscape' ? 11 : 14} style={{ color: '#F4F6F5' }}>{detail}</Txt><Txt size={10} style={{ color: '#A1A9AE' }}>Unverified estimate · not EMI · Know the cost. Own the value.</Txt></View><Button label={busy ? 'Preparing…' : 'Share image'} disabled={busy} onPress={() => void image()}/><Button label="Share text" secondary onPress={() => void Share.share({ message }).catch(e => Alert.alert('Unable to share', String(e)))}/></Screen>; }
