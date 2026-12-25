<script setup lang="ts">
import '@/styles/modal.css';
import '@/styles/collapse.css';

import survivorIcon from '@/assets/survivor-icon.webp';
import killerIcon from '@/assets/killer-icon.webp';
import bothIcon from '@/assets/both-icon.webp';

import GameItemDisplayDesc from '@/components/gameitem/GameItemDisplayDesc.vue';
import StatusEffect from '@/components/status-effect/StatusEffect.vue';
import { ChevronDown } from 'lucide-vue-next';

import getRarityColor from '@/utils/getRarityColor';
import { getGameItemImage } from '@/utils/resolveGameItemImg';
import { mentionedStatusEffects } from '@/utils/mentionedStatusEffects';
import { statusEffectPath } from '@/utils/statusEffectSeo';
import { gameItemOwnerLabel } from '@/utils/gameItemSeo';
import { statusEffectColor, statusEffectSideLabel } from '@/utils/statusEffectStyle';

import type { GameItem } from '@/types/gameItem';
import { isStatusEffect, type StatusEffect as StatusEffectData } from '@/types/statusEffect';
import { computed, ref, watch } from 'vue';

const props = defineProps<{
    // A status effect is a game item without an owner, rarity, or quote
    gameItem: GameItem | StatusEffectData;
}>();

// Exactly one of these is set, so the template can use each one's own fields
const gameItem = computed(() => (isStatusEffect(props.gameItem) ? null : props.gameItem));
const statusEffect = computed(() => (isStatusEffect(props.gameItem) ? props.gameItem : null));

const ownerLabel = computed(() => (gameItem.value ? gameItemOwnerLabel(gameItem.value) : ''));

// The faint Killer/Survivor watermark; items for both sides get the half-and-half badge
const sideIcon = computed(() => {
    if (props.gameItem.side === 'Killer') return killerIcon;
    if (props.gameItem.side === 'Survivor') return survivorIcon;
    return bothIcon;
});

// More Info: the status effects this item mentions, collapsed until asked for
const statusEffects = computed(() => (gameItem.value ? mentionedStatusEffects(gameItem.value) : []));
const moreInfoOpen = ref(false);
// The perks page reuses one display for every item it opens, so start each one collapsed
watch(
    () => props.gameItem.id,
    () => {
        moreInfoOpen.value = false;
    }
);
</script>
<template>
    <div class="game-item-display-container">
        <div class="game-item-header-container">
            <div class="game-item-title-meta">
                <h2 class="game-item-header">
                    {{ props.gameItem.name }}
                </h2>
                <div
                    v-if="statusEffect"
                    class="metadata-container"
                >
                    <span
                        class="card-rarity"
                        :style="{ color: statusEffectColor(statusEffect) }"
                    >
                        {{ statusEffect.type }}
                    </span>
                    <span class="metadata-text"> • </span>
                    <span class="metadata-text">
                        {{ statusEffectSideLabel(statusEffect) }}
                    </span>
                </div>
                <div
                    v-if="gameItem"
                    class="metadata-container"
                >
                    <span
                        v-if="gameItem.owner"
                        class="metadata-text"
                    >
                        {{ ownerLabel }}
                    </span>
                    <span class="metadata-text"> • </span>
                    <span class="metadata-text">
                        {{ gameItem.type }}
                    </span>
                    <div
                        v-if="gameItem.rarity"
                        class="rarity-container"
                    >
                        <span class="metadata-text"> • </span>
                        <span
                            class="card-rarity"
                            :style="{ color: getRarityColor(gameItem.rarity) }"
                        >
                            {{ gameItem.rarity }}
                        </span>
                    </div>
                </div>
            </div>
            <img
                class="game-item-icon"
                :src="getGameItemImage(props.gameItem.id)"
            />
        </div>
        <GameItemDisplayDesc :desc="props.gameItem.description" />
        <div
            v-if="statusEffects.length > 0"
            class="more-info"
        >
            <button
                class="more-info-btn"
                :aria-expanded="moreInfoOpen"
                @click="moreInfoOpen = !moreInfoOpen"
            >
                <span>Status Effect Info</span>
                <ChevronDown
                    class="more-info-chevron"
                    :class="{ open: moreInfoOpen }"
                    :size="18"
                />
            </button>
            <!-- Always rendered so it (and the modal around it) can grow and shrink smoothly;
                 inert while closed so its contents can't be tabbed to -->
            <div
                class="collapse"
                :class="{ open: moreInfoOpen }"
                :inert="!moreInfoOpen"
            >
                <div class="collapse-inner">
                    <div class="more-info-list">
                        <StatusEffect
                            v-for="mentioned in statusEffects"
                            :key="mentioned.id"
                            :status-effect="mentioned"
                            compact
                        />
                    </div>
                </div>
            </div>
        </div>
        <p
            v-if="gameItem?.quote"
            class="game-item-display-quote"
        >
            {{ gameItem.quote }}
        </p>
        <div class="game-item-footer">
            <RouterLink
                v-if="statusEffect"
                class="game-item-footer-link"
                :to="statusEffectPath(statusEffect)"
            >
                View on Status Effects page ➞
            </RouterLink>
            <template v-if="gameItem?.lastUpdated">
                <span> Last Updated: {{ gameItem.lastUpdated }} </span>
                <span>•</span>
            </template>
            <span v-else-if="statusEffect">•</span>
            <span> v{{ props.gameItem.version }} </span>
        </div>
        <img
            class="gid-side-icon"
            :src="sideIcon"
            alt=""
        />
    </div>
</template>
<style scoped>
.game-item-display-container {
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow-y: scroll;
    padding: 0.5rem 2rem 0.5rem 1rem;
    gap: 2rem;

    & h3 {
        color: var(--standard-white);
        font-weight: 900;
        font-size: var(--game-item-h3-size);
        margin: 0;
        margin-top: 2rem;
    }
}

.game-item-header-container {
    display: flex;
    flex-direction: row;
    width: 100%;
    gap: 2rem;
}

.game-item-title-meta {
    display: flex;
    flex-direction: column;
}

.game-item-header {
    color: var(--standard-white);
    font-weight: 900;
    font-size: var(--game-item-h2-size);
    margin: 0 1rem 0.75rem 0;
    text-shadow: var(--large-text-glow);
}

.game-item-icon {
    margin-left: auto;
    height: 5rem;
    width: 5rem;
    border: none;
}

.metadata-container {
    display: flex;
    flex-flow: row wrap;
    gap: 0.75rem;
}

.rarity-container {
    display: flex;
    flex-direction: row;
    gap: 1rem;
}

.metadata-text {
    font-style: italic;
    color: var(--dim-text);
    font-weight: 700;
    font-size: 1rem;
}

.card-rarity {
    font-style: italic;
    font-weight: 700;
    font-size: 1rem;
}

.more-info {
    --collapse-gap: 0.75rem;

    display: flex;
    flex-direction: column;
    gap: var(--collapse-gap);
    margin: 0;
}

.more-info-btn {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    align-self: flex-start;
    padding: 0;
    border: none;
    background: none;
    color: var(--dim-text);
    font-size: 1rem;
    font-style: italic;
    font-weight: 700;
    transition: var(--site-transition);
    cursor: pointer;

    &:hover {
        color: var(--standard-white);
        text-shadow: var(--small-text-glow);
    }
}

.more-info-chevron {
    transition: var(--site-transition);

    &.open {
        rotate: 180deg;
    }
}

.more-info-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.game-item-display-quote {
    margin: 0.5rem 0 0;
    color: var(--dim-text);
    font-style: italic;
}

.game-item-footer {
    display: flex;
    flex-direction: row;
    gap: 1rem;
    margin-top: auto;
    padding-top: 1.5rem;
    align-self: center;
    color: var(--dim-text);
    font-weight: 700;
    font-size: 0.85rem;
}

.game-item-footer-link {
    color: inherit;
    text-decoration: none;
    transition: var(--site-transition);

    &:hover {
        color: var(--standard-white);
        text-shadow: var(--small-text-glow);
    }
}

.gid-side-icon {
    /* Scales with the modal, so a short card doesn't need extra height to fit it */
    height: min(20rem, 85%);
    aspect-ratio: 1;
    object-fit: contain;
    position: absolute;
    bottom: 0;
    right: 0;
    opacity: 1.5%;
    pointer-events: none;
}
</style>
