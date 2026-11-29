import { computed } from 'vue';
import {
    survivorPerks,
    survivorAddOns as rawSurvivorAddOns,
    survivorItems,
    killerPerks,
    killerAddOns as rawKillerAddOns,
    offerings as rawOfferings,
    offeringCategories,
    killers,
    survivors,
    items,
    killersByRelease,
    survivorsByRelease,
    statusEffects,
} from '@/utils/loadData';

export function useData() {
    const combinedPerks = computed(() => {
        return [...survivorPerks, ...killerPerks].sort((a, b) => a.name.localeCompare(b.name));
    });

    const combinedAddOns = computed(() => {
        return [...rawSurvivorAddOns, ...rawKillerAddOns].sort((a, b) => a.name.localeCompare(b.name));
    });

    const survivorAddOns = computed(() => {
        return [...rawSurvivorAddOns].sort((a, b) => a.name.localeCompare(b.name));
    });

    const killerAddOns = computed(() => {
        return [...rawKillerAddOns].sort((a, b) => a.name.localeCompare(b.name));
    });

    const offerings = computed(() => {
        return [...rawOfferings].sort((a, b) => a.name.localeCompare(b.name));
    });

    const combinedGameItems = computed(() => {
        return [...survivorPerks, ...rawSurvivorAddOns, ...killerPerks, ...rawKillerAddOns, ...rawOfferings].sort(
            (a, b) => a.name.localeCompare(b.name)
        );
    });

    return {
        combinedPerks,
        combinedAddOns,
        combinedGameItems,
        survivorPerks,
        survivorAddOns,
        survivorItems,
        killerPerks,
        killerAddOns,
        offerings,
        offeringCategories,
        killers,
        survivors,
        items,
        killersByRelease,
        survivorsByRelease,
        statusEffects,
    };
}
