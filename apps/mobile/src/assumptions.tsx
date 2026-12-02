import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { defaults, forecast, MONEY_KEYS, parseMoney, PERIODS, rupees, type Assumptions } from '@realcost/calculation-engine';
import { Button, Card, Choices, ErrorText, Field, Txt } from './ui';
import { type Scenario } from './store';
const amount = z.string().refine(v => { try {
    parseMoney(v);
    return true;
}
catch {
    return false;
} }, { message: 'Enter a valid amount, up to 2 decimal places.' });
const schema = z.object({ purchase: amount, accessories: amount, maintenance: amount, financing: amount, resale: amount, months: z.number().int().min(1).max(120), condition: z.enum(['New', 'Refurbished', 'Used']) });
type Form = z.infer<typeof schema>;
const toForm = (a: Assumptions): Form => ({ purchase: String(a.purchase / 100), accessories: String(a.accessories / 100), maintenance: String(a.maintenance / 100), financing: String(a.financing / 100), resale: String(a.resale / 100), months: a.months, condition: a.condition });
const toAssumptions = (v: Form): Assumptions => ({ ...v, purchase: parseMoney(v.purchase), accessories: parseMoney(v.accessories), maintenance: parseMoney(v.maintenance), financing: parseMoney(v.financing), resale: parseMoney(v.resale) });
const labels = { purchase: 'Purchase price (₹)', accessories: 'Accessories (₹)', maintenance: 'Maintenance / ownership expenses (₹)', financing: 'Financing interest and fees only (₹)', resale: 'Expected resale value (₹)' };
export function AssumptionForm({ scenario, onSave, button = 'Analyze ownership cost', fixedPeriod = false }: {
    scenario: Scenario;
    onSave: (s: Scenario) => void;
    button?: string;
    fixedPeriod?: boolean;
}) { const { control, handleSubmit, watch, reset, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: toForm(scenario.assumptions) }); const [resaleEdited, setResaleEdited] = useState(scenario.resaleEdited); const values = watch(); let preview: string | null = null; try {
    preview = rupees(forecast(toAssumptions(values)).monthly);
}
catch { } return <><Card><Txt weight="700">Ownership duration · months</Txt><Controller control={control} name="months" render={({ field }) => <Choices values={fixedPeriod ? [scenario.assumptions.months] : PERIODS} value={field.value} onChange={field.onChange}/>}/><Txt weight="700">Device condition</Txt><Controller control={control} name="condition" render={({ field }) => <Choices values={['New', 'Refurbished', 'Used'] as const} value={field.value} onChange={field.onChange}/>}/></Card><Card>{MONEY_KEYS.map(key => <Controller key={key} control={control} name={key} render={({ field }) => <><Field label={labels[key]} value={field.value} onChangeText={v => { if (key === 'resale')
    setResaleEdited(true); field.onChange(v); }} onBlur={field.onBlur} keyboardType="decimal-pad"/><Txt muted size={11}>{key === 'financing' ? 'Do not include loan principal or EMI totals.' : key === 'resale' ? 'Enter your own expected resale at the selected duration.' : ''}</Txt>{errors[key]?.message && <ErrorText message={String(errors[key]?.message)}/>}</>}/>)}</Card><Txt muted>{scenario.product.source === 'demo' && !resaleEdited ? 'Seed resale is a 24-month demonstration amount. Changing duration or condition does not recalculate it; edit it manually.' : 'Resale is user-entered and has not been independently verified.'}</Txt>{preview !== null && <Card><Txt muted>Estimated economic cost</Txt><Txt accent size={32} weight="800">{preview}/mo</Txt></Card>}<Button label={button} onPress={handleSubmit(v => onSave({ ...scenario, assumptions: toAssumptions(v), resaleEdited }))}/><Button label="Reset to defaults" secondary onPress={() => { reset(toForm(defaults(scenario.product, scenario.assumptions.months))); setResaleEdited(scenario.product.source === 'manual'); }}/></>; }
