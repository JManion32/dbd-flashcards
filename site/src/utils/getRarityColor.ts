/* For translating the JSON into a clean GameItem display */

export default function getRarityColor(rarity: string | undefined) {
    if (rarity === 'Common') {
        return 'var(--common-rarity)';
    }
    if (rarity === 'Uncommon') {
        return 'var(--uncommon-rarity)';
    }
    if (rarity === 'Rare') {
        return 'var(--rare-rarity)';
    }
    if (rarity === 'Very Rare') {
        return 'var(--very-rare-rarity)';
    }
    if (rarity === 'Visceral') {
        return 'var(--visceral-rarity)';
    }
    if (rarity === 'Event') {
        return 'var(--event-rarity)';
    }
    return 'var(--very-rare-rarity)';
}
