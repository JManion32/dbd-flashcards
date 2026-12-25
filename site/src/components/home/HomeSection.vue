<script setup lang="ts" generic="T extends { id: string }">
import { ref } from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import { useRevealOnScroll } from '@/composables/useRevealOnScroll';
import GameItemCarousel from '../gameitem/GameItemCarousel.vue';

const props = defineProps<{
    title: string;
    id: string;
    // Where "See All" goes
    to: RouteLocationRaw;
    items: T[];
}>();

// Each carousel card, e.g. <GameItemModal :game-item="item" />
defineSlots<{
    default(props: { item: T }): unknown;
}>();

const sectionRef = ref<HTMLElement | null>(null);
const isVisible = useRevealOnScroll(sectionRef);
</script>
<template>
    <section
        :id="props.id"
        ref="sectionRef"
        class="home-section-container"
    >
        <div
            class="home-section-content reveal"
            :class="{ visible: isVisible }"
        >
            <div class="section-header-container">
                <h2 class="section-header">
                    {{ props.title }}
                </h2>
                <RouterLink
                    class="full-page-link"
                    :to="props.to"
                >
                    See All ➞
                </RouterLink>
            </div>
            <GameItemCarousel
                v-slot="{ item }"
                :items="props.items"
            >
                <slot :item="item" />
            </GameItemCarousel>
        </div>
    </section>
</template>
<style scoped>
.home-section-container {
    scroll-margin-top: 6rem;
    margin-top: 3rem;
    width: var(--home-section-width);
}

.section-header-container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 1.25rem;
}

.section-header {
    margin: 0;
    color: var(--standard-white);
    font-size: var(--home-section-header);
    font-weight: 900;
    display: inline-block;
    text-shadow: var(--large-text-glow);
    margin-right: 2rem;
}

.full-page-link {
    text-decoration: none;
    font-weight: 700;
    font-size: 1rem;
    transition: var(--site-transition);
    color: var(--dim-text);

    &:hover {
        scale: 1.05;
        color: var(--standard-white);
        text-shadow: var(--small-text-glow);
    }
}
</style>
