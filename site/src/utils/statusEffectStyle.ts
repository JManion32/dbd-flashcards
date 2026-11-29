import type { StatusEffect } from '@/types/statusEffect';

// Buffs are gold, debuffs red (colors.css)
export function statusEffectColor(statusEffect: Pick<StatusEffect, 'type'>) {
    return statusEffect.type === 'Debuff' ? 'var(--status-effect-debuff)' : 'var(--status-effect-buff)';
}

// "Killers & Survivors" when it applies to both sides
export function statusEffectSideLabel(statusEffect: Pick<StatusEffect, 'side'>) {
    return statusEffect.side === 'All' ? 'Killers & Survivors' : `${statusEffect.side}s`;
}
