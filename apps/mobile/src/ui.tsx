import React, { type ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View, StyleSheet, KeyboardAvoidingView, Platform, type TextInputProps, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { type Product, rupees } from '@realcost/calculation-engine';
import { useTheme } from './theme';
export function Txt({ children, size = 14, weight = '400', muted = false, accent = false, style }: {
    children: ReactNode;
    size?: number;
    weight?: '400' | '500' | '600' | '700' | '800';
    muted?: boolean;
    accent?: boolean;
    style?: import('react-native').TextStyle;
}) { const t = useTheme(); return <Text style={[{ fontSize: size, lineHeight: Math.ceil(size * 1.32), fontWeight: weight, color: accent ? t.accent : muted ? t.muted : t.text }, style]}>{children}</Text>; }
export function Screen({ children, back = false, title }: {
    children: ReactNode;
    back?: boolean;
    title?: string;
}) { const t = useTheme(), r = useRouter(); return <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={{ flex: 1, backgroundColor: t.background }}><KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 16, width: '100%', maxWidth: 640, alignSelf: 'center', paddingBottom: 32 }}>{(back || title) && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>{back && <Button label="‹ Back" secondary onPress={() => r.canGoBack() ? r.back() : r.replace('/(tabs)/discover')}/>}<View style={{ flex: 1 }}><Txt size={18} weight="700">{title}</Txt></View></View>}{children}</ScrollView></KeyboardAvoidingView></SafeAreaView>; }
export function Card({ children, style }: {
    children: ReactNode;
    style?: ViewStyle;
}) { const t = useTheme(); return <View style={[{ backgroundColor: t.surface, borderColor: t.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 12 }, style]}>{children}</View>; }
export function Button({ label, onPress, secondary = false, disabled = false, danger = false }: {
    label: string;
    onPress: () => void;
    secondary?: boolean;
    disabled?: boolean;
    danger?: boolean;
}) { const t = useTheme(); return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => ({ minHeight: 48, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, borderWidth: 1, borderColor: danger ? t.danger : secondary ? t.border : t.accent, backgroundColor: secondary || danger ? t.surface : t.accent, opacity: disabled ? .45 : pressed ? .8 : 1 })}><Text style={{ fontWeight: '700', fontSize: 14, textAlign: 'center', color: danger ? t.danger : secondary ? t.text : t.onAccent }}>{label}</Text></Pressable>; }
export function Field({ label, ...props }: TextInputProps & {
    label: string;
}) { const t = useTheme(); return <View style={{ gap: 6 }}><Txt muted weight="600" size={12}>{label}</Txt><TextInput accessibilityLabel={label} placeholderTextColor={t.muted} {...props} style={[{ minHeight: 50, borderWidth: 1, borderColor: t.border, borderRadius: 12, backgroundColor: t.raised, color: t.text, paddingHorizontal: 14, paddingVertical: 10, fontSize: 16 }, props.style]}/></View>; }
export function Choices<T extends string | number>({ values, value, onChange }: {
    values: readonly T[];
    value: T;
    onChange: (v: T) => void;
}) { const t = useTheme(); return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{values.map(v => <Pressable key={v} accessibilityRole="button" accessibilityState={{ selected: v === value }} onPress={() => onChange(v)} style={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: v === value ? t.accent : t.border, backgroundColor: v === value ? t.raised : t.surface }}><Txt weight="600" accent={v === value}>{String(v)}</Txt></Pressable>)}</View>; }
export function Line({ label, value, emphasis = false }: {
    label: string;
    value: string;
    emphasis?: boolean;
}) { const t = useTheme(); return <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingVertical: 7, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: t.border }}><View style={{ flex: 1 }}><Txt muted={!emphasis} weight={emphasis ? '700' : '400'}>{label}</Txt></View><Txt weight="700" accent={emphasis} style={{ textAlign: 'right' }}>{value}</Txt></View>; }
export function Phone({ product, large = false }: {
    product: Product;
    large?: boolean;
}) { const w = large ? 106 : 48, h = large ? 190 : 84; return <View accessible accessibilityLabel={`${product.name} illustrative device`} style={{ width: w, height: h, borderRadius: large ? 20 : 11, backgroundColor: product.color, borderWidth: 2, borderColor: '#999B9D', alignItems: 'flex-start', padding: large ? 9 : 4, transform: [{ rotate: '-5deg' }] }}><View style={{ backgroundColor: '#343A43', borderRadius: large ? 14 : 7, padding: 4, gap: 4 }}>{[0, 1].map(k => <View key={k} style={{ width: large ? 23 : 10, height: large ? 23 : 10, borderRadius: 20, backgroundColor: '#151B22', borderWidth: 2, borderColor: '#8D959C' }}/>)}</View><View style={{ position: 'absolute', bottom: 8, left: w / 2 - 7, width: 14, height: 2, backgroundColor: '#D4D6D7', borderRadius: 2 }}/></View>; }
export function ProductRow({ product, onPress }: {
    product: Product;
    onPress: () => void;
}) { const t = useTheme(); return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${product.name}, ${rupees(product.price)}, demonstration price`} style={{ flexDirection: 'row', gap: 14, alignItems: 'center', borderWidth: 1, borderColor: t.border, backgroundColor: t.surface, padding: 12, borderRadius: 16, minHeight: 106 }}><Phone product={product}/><View style={{ flex: 1, gap: 3 }}><Txt weight="700" size={16}>{product.name}</Txt><Txt muted size={12}>{product.brand} · {product.storage}</Txt><Txt weight="700">{rupees(product.price)}</Txt><Txt muted size={11}>Demo reference price</Txt></View><Txt accent size={22}>›</Txt></Pressable>; }
export function ErrorText({ message }: {
    message: string;
}) { const t = useTheme(); return <Text accessibilityLiveRegion="polite" style={{ color: t.danger, fontSize: 13 }}>{message}</Text>; }
export function Loading() { const t = useTheme(); return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: t.background }}><ActivityIndicator color={t.accent}/><Txt muted>Loading REALCOST…</Txt></View>; }
export function Brand() { return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Txt accent size={24} weight="800">◈</Txt><Txt size={20} weight="800" style={{ letterSpacing: 1.5 }}>REALCOST</Txt></View>; }
