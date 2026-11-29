<script setup lang="ts">
import '@/styles/modal.css';
import { computed, nextTick, ref } from 'vue';
import { RouterLink, type RouteLocationRaw } from 'vue-router';

import Modal from '@/components/Modal.vue';
import GameItemDisplay from '@/components/gameitem/GameItemDisplay.vue';
import getRarityColor from '@/utils/getRarityColor';
import { statusEffectColor } from '@/utils/statusEffectStyle';
import { getTintStyle } from '@/utils/tintStyle';

import type { GameItem } from '@/types/gameItem';
import { isStatusEffect, type StatusEffect } from '@/types/statusEffect';

import { getGameItemImage } from '@/utils/resolveGameItemImg';

const props = defineProps<{
    gameItem: GameItem | StatusEffect;
    // When set, the card is a link to the item's own page and the parent shows the modal for that
    // URL. Without it (e.g. the home carousel) the card opens its own modal in place.
    to?: RouteLocationRaw;
    // 'card' (default): icon above the name, for carousels and grids. 'row': icon beside the name, compact.
    variant?: 'card' | 'row';
}>();

const visible = ref(false);
const opened = ref(false);
function open() {
    if (props.to) {
        return;
    }
    // Mount the Modal hidden first, then show it
    opened.value = true;
    nextTick(() => {
        visible.value = true;
    });
}
// Status effects are colored buff/debuff. Perks have no rarity, so they keep the default card and modal colors
const rarityColor = computed(() => {
    if (isStatusEffect(props.gameItem)) {
        return statusEffectColor(props.gameItem);
    }
    return props.gameItem.rarity ? getRarityColor(props.gameItem.rarity) : 'var(--very-rare-rarity)';
});
</script>
<template>
    <component
        :is="props.to ? RouterLink : 'div'"
        v-bind="props.to ? { to: props.to } : {}"
        class="display-card"
        :class="{ 'display-card-row': props.variant === 'row' }"
        :style="getTintStyle(rarityColor)"
        @click="open"
    >
        <img
            class="display-card-img"
            :src="getGameItemImage(props.gameItem.id)"
            loading="lazy"
            decoding="async"
            draggable="false"
        />
        <!--TODO: Something more robust... It's only these 2 Skull Merchant Add-Ons tho...-->
        <span
            class="display-card-title"
            :class="{
                'display-card-title-long': [
                    'Advanced Movement Prediction',
                    'Iridescent Unpublished Manuscript',
                ].includes(gameItem.name),
            }"
            >{{ props.gameItem.name }}</span
        >
    </component>
    <Modal
        v-if="opened && !props.to"
        :visible="visible"
        :color="rarityColor"
        transition="scale"
        @close="visible = false"
    >
        <!-- A little prop drilling never hurt anyone right? -->
        <GameItemDisplay :game-item="props.gameItem" />
    </Modal>
</template>
<style scoped>
.display-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 12rem;
    height: 10rem;
    background: var(--dark-3);
    border-radius: 1rem;
    transition: var(--site-transition);
    overflow: hidden;
    opacity: 70%;
    padding: 1rem;
    user-select: none;

    &:hover {
        cursor: pointer;
        opacity: 100%;
    }
}

.display-card-img {
    width: 5.5rem;
    height: 5.5rem;
    object-fit: contain;
}

.display-card-title {
    color: var(--standard-white);
    font-weight: 800;
    text-align: center;
    font-size: 1rem;
}

.display-card-title-long {
    font-size: 0.85rem;
}

/* Row variant: icon beside the name, full width of its grid cell */
.display-card.display-card-row {
    flex-direction: row;
    gap: 0.7rem;
    width: 100%;
    height: auto;
    padding: 0.5rem 0.85rem 0.5rem 0.5rem;
    border-radius: 0.75rem;

    & .display-card-img {
        flex-shrink: 0;
        width: 2.75rem;
        height: 2.75rem;
    }

    & .display-card-title {
        overflow: hidden;
        text-align: left;
        font-size: 0.95rem;
        white-space: nowrap;
        text-overflow: ellipsis; /* only if the grid can't give it room, e.g. a very narrow phone */
    }
}

.card-modal-content {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: scroll;
    padding: 0.5rem 2rem 0.5rem 1rem;

    & h2 {
        color: var(--standard-white);
        font-weight: 900;
        font-size: 2.5rem;
        margin: 0;
        margin-bottom: 0.75rem;
        text-shadow: var(--large-text-glow);
    }

    & h3 {
        color: var(--standard-white);
        font-weight: 900;
        font-size: 1.6rem;
        margin: 0;
        margin-top: 2rem;
        text-shadow: var(--small-text-glow);
    }
}

.metadata-container {
    display: flex;
    flex-direction: row;
    gap: 1rem;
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
}

.card-rarity {
    font-style: italic;
    font-weight: 700;
}
</style>
