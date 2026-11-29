import type { DescriptionBlock } from './gameItem.ts';

export interface StatusEffect {
    name: string;
    id: string;
    side: 'Survivor' | 'Killer' | 'All';
    type: 'Buff' | 'Debuff';
    description: DescriptionBlock[];
    version: string;
}

// Perks, add-ons, and items have Perk/Add-On/Item types, so the type alone tells them apart
export function isStatusEffect(entry: { type: string }): entry is StatusEffect {
    return entry.type === 'Buff' || entry.type === 'Debuff';
}
