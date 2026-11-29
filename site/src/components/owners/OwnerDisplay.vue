<script setup lang="ts">
import { computed } from 'vue';
import { ChevronDown } from 'lucide-vue-next';

import GameItemModal from '@/components/gameitem/GameItemModal.vue';
import GameItemDisplayText from '@/components/gameitem/GameItemDisplayText.vue';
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

// Rarest first (rarities.json runs Visceral -> Common), then A-Z within a rarity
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
</script>

<template>
    <section class="owner-display-container">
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
                @click="addOnsOpen = !addOnsOpen"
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
                class="owner-collapse"
                :class="{ open: addOnsOpen }"
                :inert="!addOnsOpen"
            >
                <div class="owner-collapse-inner">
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
    font-size: 0.95rem;
    font-weight: 600;
}

.owner-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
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

/* Row cards: as many columns as fit, stretched to span the box. A column is wide enough for the
   longest name on the page (--row-card-name, from ItemsPage; x0.95 for the title's 0.95rem) plus the
   card's padding, icon, and gap (GameItemModal's row variant), so names never wrap. Never wider than the box, for phones. */
.owner-cards {
    display: grid;
    grid-template-columns: repeat(
        auto-fill,
        minmax(min(calc(var(--row-card-name, 20ch) * 0.95 + 1.35rem + 2.75rem + 0.7rem), 100%), 1fr)
    );
    gap: 0.6rem;
}

/* Full-width bar so it's an easy tap target, styled like a section title */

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

    &:hover {
        text-shadow: var(--small-text-glow);
    }
}

/* Opens by animating the row from 0fr to 1fr (its content's real height), so no fixed max-height.
   The negative margin cancels .owner-section's 1rem gap while closed, so there's no empty space. */
.owner-collapse {
    display: grid;
    grid-template-rows: 0fr;
    margin-top: -1rem;
    opacity: 0;
    transition:
        grid-template-rows 0.35s ease,
        margin-top 0.35s ease,
        opacity 0.25s ease;

    &.open {
        grid-template-rows: 1fr;
        margin-top: 0;
        opacity: 1;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
}

.owner-collapse-inner {
    overflow: hidden;
    min-height: 0;
}

.owner-section-chevron {
    transition: var(--site-transition);

    &.open {
        rotate: 180deg;
    }
}
</style>
