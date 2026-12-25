<script setup lang="ts">
import '@/styles/collapse.css';

import { computed, ref } from 'vue';
import { ChevronDown } from 'lucide-vue-next';

import GameItemModal from '@/components/gameitem/GameItemModal.vue';
import GameItemDisplayText from '@/components/gameitem/GameItemDisplayText.vue';
import { scrollAfterExpand } from '@/utils/scrollAfterExpand';
import rarityOrder from '../../../../data/validation/rarities.json';

import type { GameItem } from '@/types/gameItem';

const props = defineProps<{
    name: string;
    description?: string;
    // Heading for the main section, e.g. 'Items' or 'Perks'
    mainTitle: string;
    mainItems: GameItem[];
    addOns?: GameItem[];
}>();

// rarities.json order (rarest first, Event last), then A-Z
function byRarity(gameItems: GameItem[]) {
    const rank = (gameItem: GameItem) => {
        const index = rarityOrder.indexOf(gameItem.rarity ?? '');
        return index === -1 ? rarityOrder.length : index;
    };
    return [...gameItems].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

const mainItems = computed(() => byRarity(props.mainItems));
const addOns = computed(() => byRarity(props.addOns ?? []));

// Add-ons start hidden so the page opens as a short list of each item's variants
// v-model:add-ons-open lets the page open or close every box at once (Expand All / Collapse All)
const addOnsOpen = defineModel<boolean>('addOnsOpen', { default: false });

// Opening one box's add-ons scrolls that box to the top of the page (Expand All doesn't scroll)
const box = ref<HTMLElement>();
const addOnsCollapse = ref<HTMLElement>();
function toggleAddOns() {
    // Read before setting: the page owns the value, so addOnsOpen doesn't change until it re-renders
    const opening = !addOnsOpen.value;
    addOnsOpen.value = opening;
    const target = box.value;
    if (opening && target && addOnsCollapse.value) {
        scrollAfterExpand(addOnsCollapse.value, (smooth) =>
            target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
        );
    }
}
</script>

<template>
    <section
        ref="box"
        class="owner-display-container"
    >
        <header class="owner-header">
            <h2 class="owner-title">
                {{ props.name }}
            </h2>
            <p
                v-if="props.description"
                class="owner-desc"
            >
                <GameItemDisplayText :text="props.description" />
            </p>
        </header>
        <div
            v-if="mainItems.length > 0"
            class="owner-section"
        >
            <!-- Same cards as the add-ons: the modal has the full description, quote, and status effects -->
            <div class="owner-cards">
                <GameItemModal
                    v-for="gameItem in mainItems"
                    :key="gameItem.id"
                    :game-item="gameItem"
                    variant="row"
                />
            </div>
        </div>
        <div
            v-if="addOns.length > 0"
            class="owner-section"
        >
            <button
                class="owner-section-toggle"
                :aria-expanded="addOnsOpen"
                @click="toggleAddOns"
            >
                Add-Ons
                <ChevronDown
                    class="owner-section-chevron"
                    :class="{ open: addOnsOpen }"
                    :size="20"
                />
            </button>
            <!-- Always rendered so it can animate; inert while closed so its cards can't be tabbed to -->
            <div
                ref="addOnsCollapse"
                class="collapse"
                :class="{ open: addOnsOpen }"
                :inert="!addOnsOpen"
            >
                <div class="collapse-inner">
                    <div class="owner-cards">
                        <GameItemModal
                            v-for="gameItem in addOns"
                            :key="gameItem.id"
                            :game-item="gameItem"
                            variant="row"
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.owner-display-container {
    /* Clears the fixed 4rem header when the box is scrolled to the top */
    scroll-margin-top: 5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 2rem;
    border-radius: 1rem;
    background: var(--dark-1);
    border: 1px solid var(--dark-4);
    width: var(--owner-display-width);
}

.owner-header {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.owner-title {
    margin: 0;
    color: var(--standard-white);
    font-size: 2.5rem;
    font-weight: 900;
    text-shadow: var(--large-text-glow);
}

.owner-desc {
    margin: 0;
    max-width: 60rem;
    color: var(--dim-text);
    font-size: 1.2rem;
    font-weight: 600;
}

.owner-section {
    --collapse-gap: 1rem;

    display: flex;
    flex-direction: column;
    gap: var(--collapse-gap);
}

.owner-section-title {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    margin: 0;
    color: var(--standard-white);
    font-size: var(--game-item-h3-size);
    font-weight: 900;
}

/* Columns fit the longest name (x0.95 for the 0.95rem title) plus the row card's padding, icon, and gap */
.owner-cards {
    display: grid;
    grid-template-columns: repeat(
        auto-fill,
        minmax(min(calc(var(--row-card-name, 20ch) * 0.95 + 1.35rem + 2.75rem + 0.7rem), 100%), 1fr)
    );
    gap: 0.6rem;
}

/* Spans the whole row, so anywhere on the header line opens it */
.owner-section-toggle {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    color: var(--standard-white);
    font: inherit;
    font-size: var(--game-item-h3-size);
    font-weight: 900;
    cursor: pointer;
    transition: var(--site-transition);
    margin-top: 0.5rem;

    &:hover {
        text-shadow: var(--small-text-glow);
    }
}

.owner-section-chevron {
    transition: var(--site-transition);

    &.open {
        rotate: 180deg;
    }
}
</style>
