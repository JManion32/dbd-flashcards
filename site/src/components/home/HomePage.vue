<script setup lang="ts">
import HomeBanner from '@/components/home/HomeBanner.vue';
import HomeAbout from '@/components/home/HomeAbout.vue';
import HomeSection from '@/components/home/HomeSection.vue';
import TestKnowledge from '@/components/home/TestKnowledge.vue';
import GameItemModal from '@/components/gameitem/GameItemModal.vue';
import { useData } from '@/stores/useData';
import { STATUS_EFFECTS_PATH } from '@/utils/statusEffectSeo';

const { killerPerks, killerAddOns, survivorPerks, survivorAddOns, offerings, statusEffects } = useData();
</script>
<template>
    <div class="home-container">
        <HomeBanner />
        <HomeSection
            id="killer-perks"
            v-slot="{ item }"
            title="Killer Perks"
            :to="{ path: '/perks', query: { side: 'Killer' } }"
            :items="killerPerks"
        >
            <GameItemModal :game-item="item" />
        </HomeSection>
        <HomeSection
            id="killer-addons"
            v-slot="{ item }"
            title="Killer Add-Ons"
            :to="{ path: '/add-ons', query: { side: 'Killer' } }"
            :items="killerAddOns"
        >
            <GameItemModal :game-item="item" />
        </HomeSection>
        <HomeSection
            id="survivor-perks"
            v-slot="{ item }"
            title="Survivor Perks"
            :to="{ path: '/perks', query: { side: 'Survivor' } }"
            :items="survivorPerks"
        >
            <GameItemModal :game-item="item" />
        </HomeSection>
        <HomeSection
            id="survivor-addons"
            v-slot="{ item }"
            title="Survivor Add-Ons"
            :to="{ path: '/add-ons', query: { side: 'Survivor' } }"
            :items="survivorAddOns"
        >
            <GameItemModal :game-item="item" />
        </HomeSection>
        <HomeSection
            id="offerings"
            v-slot="{ item }"
            title="Offerings"
            to="/offerings"
            :items="offerings"
        >
            <GameItemModal :game-item="item" />
        </HomeSection>
        <HomeSection
            id="status-effects"
            v-slot="{ item }"
            title="Status Effects"
            :to="STATUS_EFFECTS_PATH"
            :items="statusEffects"
        >
            <GameItemModal :game-item="item" />
        </HomeSection>
        <TestKnowledge />
        <HomeAbout id="home-about" />
    </div>
</template>
<style scoped>
.home-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: var(--home-container-gap);
}

.home-bottom-divider {
    border: none;
    border-bottom: 1px solid var(--dark-4);

    /* Match the content above/below instead of spanning the page */
    width: var(--home-section-width);
    margin: 0;
}
</style>
