import { statusEffects } from '@/utils/loadData';
import type { GameItem } from '@/types/gameItem';
import type { StatusEffect } from '@/types/statusEffect';

const byName = new Map(statusEffects.map((statusEffect) => [statusEffect.name.toLowerCase(), statusEffect]));

// "[Madness III]" and "[Bloodlust II]" are tiers of one status effect
function findStatusEffect(term: string) {
    return byName.get(term.replace(/\s+[IVX]+$/, '').toLowerCase());
}

// Status effects named in an item's description (as [Exposed], [Deep Wound], ...), in the order they first appear
export function mentionedStatusEffects(gameItem: GameItem): StatusEffect[] {
    const descriptionTerms = gameItem.description
        .flatMap((block) => (block.type === 'text' ? [block.content] : block.items))
        .flatMap((line) => [...line.matchAll(/\[([^\]]+)\]/g)].map((match) => match[1]));

    const found = new Set<StatusEffect>();
    for (const term of descriptionTerms) {
        const statusEffect = findStatusEffect(term);
        if (statusEffect) found.add(statusEffect);
    }
    return [...found];
}
