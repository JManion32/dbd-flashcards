<script setup lang="ts">
import StartStudyModal from '@/components/study/StartStudyModal.vue';
import killerIcon from '@/assets/killer-icon.webp';
import survivorIcon from '@/assets/survivor-icon.webp';
import { getGameItemImage } from '@/utils/resolveGameItemImg';
import { Menu } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import siteLogo from '/favicon-192.png';

import { useRoute } from 'vue-router';
const route = useRoute();

// Keyed by the first part of the path, so /perks/agitation still shows "Perks"
const pageTitles: Record<string, string> = {
    '/': 'Home',
    '/killers': 'Killers',
    '/survivors': 'Survivors',
    '/items': 'Items',
    '/perks': 'Perks',
    '/add-ons': 'Add-Ons',
    '/offerings': 'Offerings',
    '/status-effects': 'Status Effects',
    '/study': 'Study',
};
const pageTitle = computed(() => pageTitles['/' + route.path.split('/')[1]] ?? '');

interface NavLink {
    to: string;
    label: string;
    icon: string;
    // Game images have empty padding around the art, so this scales them up to match the badge icons
    zoom?: number;
}

// Grouped so the list reads as two short sections instead of one long column
const navGroups: { label: string; links: NavLink[] }[] = [
    {
        label: 'Characters',
        links: [
            { to: '/killers', label: 'Killers', icon: killerIcon },
            { to: '/survivors', label: 'Survivors', icon: survivorIcon },
        ],
    },
    {
        label: 'Loadout',
        links: [
            { to: '/items', label: 'Items', icon: getGameItemImage('camping-aid-kit'), zoom: 1.35 },
            { to: '/perks', label: 'Perks', icon: getGameItemImage('adrenaline'), zoom: 1.6 },
            { to: '/add-ons', label: 'Add-Ons', icon: getGameItemImage('heavy-duty-battery'), zoom: 1.25 },
            { to: '/offerings', label: 'Offerings', icon: getGameItemImage('ebony-memento-mori'), zoom: 1.05 },
            { to: '/status-effects', label: 'Status Effects', icon: getGameItemImage('haste'), zoom: 1.35 },
        ],
    },
];

const open = ref(false);

function close() {
    open.value = false;
}
</script>

<template>
    <!-- The page title is part of the button, so clicking either opens the menu -->
    <button
        class="menu-btn"
        aria-label="Open menu"
        @click="open = true"
    >
        <Menu :size="28" />
        <span
            v-if="pageTitle"
            class="page-title"
        >
            {{ pageTitle }}
        </span>
    </button>
    <Transition name="sidebar-fade">
        <div
            v-if="open"
            class="sidebar-backdrop"
            @click="close"
        />
    </Transition>
    <Transition name="sidebar-slide">
        <div
            v-show="open"
            class="sidebar"
        >
            <RouterLink
                class="sidebar-home"
                to="/"
                title="Home"
                @click="close"
            >
                <img
                    class="sidebar-home-logo"
                    :src="siteLogo"
                    alt=""
                />
                <span class="sidebar-home-text">
                    <span class="sidebar-home-title">DBD Flashcards</span>
                    <span class="sidebar-home-subtitle">Learn all of Dead by Daylight!</span>
                </span>
            </RouterLink>
            <hr class="sidebar-divider" />
            <nav class="sidebar-nav">
                <section
                    v-for="group in navGroups"
                    :key="group.label"
                    class="sidebar-group"
                >
                    <h3 class="sidebar-group-label">{{ group.label }}</h3>
                    <RouterLink
                        v-for="link in group.links"
                        :key="link.to"
                        class="sidebar-link"
                        :to="link.to"
                        @click="close"
                    >
                        <span
                            class="sidebar-link-icon"
                            :style="{ '--icon': `url(${link.icon})`, '--zoom': link.zoom ?? 1 }"
                        />
                        {{ link.label }}
                    </RouterLink>
                </section>
            </nav>
            <div
                class="sidebar-study"
                @click="close"
            >
                <StartStudyModal v-if="route.path !== '/study'" />
            </div>
        </div>
    </Transition>
</template>

<style scoped>
.menu-btn {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 0.4rem 0.75rem 0.4rem 0.4rem;
    border: none;
    border-radius: 0.5rem;
    background: none;
    color: var(--standard-white);
    cursor: pointer;
    transition: var(--site-transition);

    &:hover {
        background: var(--dark-2);
    }
}

.page-title {
    font-size: 1.3rem;
    font-weight: 900;
    text-shadow: var(--small-text-glow);
}

.sidebar-backdrop {
    position: fixed;
    inset: 0;
    z-index: 20;
    background: rgb(0 0 0 / 60%);
}

.sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 21;
    width: 24rem;
    height: 98%;
    margin: auto 0;
    padding: 2rem;
    background: var(--header-bg);
    border-top: 2px solid var(--dark-3);
    border-right: 2px solid var(--dark-3);
    border-bottom: 2px solid var(--dark-3);
    border-radius: 0 2rem 2rem 0;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
}

.sidebar-home {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.6rem 0.75rem;
    border-radius: 1rem;
    text-decoration: none;
    transition: var(--site-transition);

    &:hover {
        background: var(--dark-3);

        & .sidebar-home-logo {
            scale: 1.08;
            border-color: color-mix(in srgb, var(--standard-gold) 60%, transparent);
        }
    }
}

.sidebar-home-logo {
    width: 3rem;
    height: 3rem;
    padding: 0.45rem;
    border-radius: 0.85rem;
    background: var(--dark-2);
    border: 1px solid var(--dark-5);
    transition: var(--site-transition);
}

.sidebar-home-text {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
}

.sidebar-home-title {
    font-size: 1.7rem;
    font-weight: 900;
    color: var(--standard-white);
    text-shadow: var(--small-text-glow);
}

.sidebar-home-subtitle {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--inactive-text);
}

/* Gold that fades out, separating the title from the nav */
.sidebar-divider {
    height: 1px;
    margin: 1.25rem 0 1.75rem;
    border: none;
    background: linear-gradient(to right, color-mix(in srgb, var(--standard-gold) 50%, transparent), transparent);
}

.sidebar-content-container {
    display: flex;
    flex-direction: column;
    height: 100%;
}

/* Pushed to the bottom of the sidebar by the auto top margin */
.sidebar-study {
    margin-top: auto;
    display: flex;
    justify-content: center;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.sidebar-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.sidebar-group-label {
    margin: 0 0 0.35rem 1rem;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--outline-gray);
}

.sidebar-link {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.8rem 1rem;
    border-radius: 1rem;
    border: 1px solid transparent;
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--inactive-text);
    transition: var(--site-transition);

    &:hover {
        color: var(--standard-white);
        background: var(--dark-3);
    }

    &.router-link-active {
        color: var(--standard-white);
        background: color-mix(in srgb, var(--standard-gold) 10%, transparent);
        border-color: color-mix(in srgb, var(--standard-gold) 60%, transparent);
    }
}

.sidebar-link-icon {
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    background-color: currentcolor;
    mask: var(--icon) center / calc(var(--zoom) * 100%) no-repeat;
    transition: var(--site-transition);
}

.sidebar-fade-enter-active,
.sidebar-fade-leave-active {
    transition: opacity 0.3s ease;
}

.sidebar-fade-enter-from,
.sidebar-fade-leave-to {
    opacity: 0;
}

.sidebar-slide-enter-active,
.sidebar-slide-leave-active {
    transition: transform 0.3s ease;
}

.sidebar-slide-enter-from,
.sidebar-slide-leave-to {
    transform: translateX(-100%);
}
</style>
