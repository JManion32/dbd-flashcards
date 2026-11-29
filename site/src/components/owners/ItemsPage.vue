<script setup lang="ts">
import { onMounted, ref } from 'vue';

import ListToolbar from '@/components/list/ListToolbar.vue';
import ListNoResults from '@/components/list/ListNoResults.vue';
import OwnerDisplay from '@/components/owners/OwnerDisplay.vue';

import { useData } from '@/stores/useData';
import { useListControls } from '@/composables/useListControls';
import { itemListConfig } from '@/utils/listConfigs/owners';
import { descriptionText } from '@/utils/listConfigs/shared';
import itemDescriptions from '@/data/item-descriptions.json';

// items.json is just the item types (Flashlight, Toolbox, ...); there's no Universal entry
const { items, survivorItems, survivorAddOns } = useData();
const itemsOf = (owner: string) => survivorItems.filter((item) => item.owner === owner);
const addOnsOf = (owner: string) => survivorAddOns.value.filter((addOn) => addOn.owner === owner);

// Search matches an item type, or the name or description of any of its variants or add-ons,
// and shows that item's whole box
const config = {
    ...itemListConfig,
    search: (owner: string) => [
        owner,
        ...[...itemsOf(owner), ...addOnsOf(owner)].flatMap((gameItem) => [
            gameItem.name,
            ...descriptionText(gameItem.description),
        ]),
    ],
};
const { state, results } = useListControls(items, config);

// Which boxes have their add-ons open, keyed by item type
const openAddOns = ref<Record<string, boolean>>({});
function expandAll() {
    openAddOns.value = Object.fromEntries(results.value.map((item) => [item, true]));
}
function collapseAll() {
    openAddOns.value = {};
}

// What each item type is in general; the item rows below give each variant's specifics
const descriptionOf = (owner: string): string | undefined => (itemDescriptions as Record<string, string>)[owner];

// Width of the longest name on the page (in em), so every box gets the same columns. OwnerDisplay reads it as --row-card-name.
const longestName = ref('20ch');
function measureLongestName() {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return;
    const SIZE = 100;
    ctx.font = `800 ${SIZE}px ${getComputedStyle(document.body).fontFamily}`;
    const widest = Math.max(
        ...[...survivorItems, ...survivorAddOns.value].map((gameItem) => ctx.measureText(gameItem.name).width)
    );
    longestName.value = `${widest / SIZE}em`;
}
onMounted(() => {
    measureLongestName();
    // The first measurement can run on the fallback font; redo it once Inter has loaded
    document.fonts.ready.then(measureLongestName);
});
</script>

<template>
    <div>
        <ListToolbar
            v-model="state"
            :config="config"
            :count="results.length"
        >
            <template #start>
                <button
                    class="quick-select-btn"
                    @click="expandAll"
                >
                    Expand All
                </button>
                <button
                    class="quick-select-btn"
                    @click="collapseAll"
                >
                    Collapse All
                </button>
            </template>
        </ListToolbar>
        <ListNoResults v-if="results.length === 0" />
        <div
            class="owner-list"
            :style="{ '--row-card-name': longestName }"
        >
            <OwnerDisplay
                v-for="item in results"
                :key="item"
                v-model:add-ons-open="openAddOns[item]"
                :name="item"
                :description="descriptionOf(item)"
                main-title="Items"
                :main-items="itemsOf(item)"
                :add-ons="addOnsOf(item)"
            />
        </div>
    </div>
</template>

<style scoped>
.owner-list {
    display: flex;
    flex-direction: column;
    gap: 3rem;
    padding: 1rem 1rem 3rem;
    align-items: center;
}
</style>
