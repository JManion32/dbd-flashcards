<script setup lang="ts">
import bannerBg from '@/assets/banner-bg.png';
import { generateSplashText } from '@/utils/generateSplashText';

const splashText = generateSplashText();
</script>

<template>
    <section class="home-banner">
        <img
            :src="bannerBg"
            class="banner-bg"
            alt=""
        />

        <div class="banner-content">
            <h1 class="banner-header">DBD Flashcards</h1>

            <p class="banner-desc">
                {{ splashText }}
            </p>
        </div>

        <nav
            class="home-h-links"
            aria-label="Home page sections"
        >
            <a href="#killer-perks">Killer Perks</a>
            <a href="#killer-addons">Killer Add-Ons</a>
            <a href="#survivor-perks">Survivor Perks</a>
            <!-- Splits the links 3 + 3 on tablets; collapses to nothing on wider screens -->
            <span
                class="home-h-links-break"
                aria-hidden="true"
            />
            <a href="#survivor-addons">Survivor Add-Ons</a>
            <a href="#offerings">Offerings</a>
            <a href="#status-effects">Status Effects</a>
        </nav>
    </section>
</template>

<style scoped>
.home-banner {
    position: relative;
    width: 100%;
    height: var(--banner-img-height);
    padding: 1rem;
    border-bottom: 1px solid var(--dark-4);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        background:
            linear-gradient(to bottom, color-mix(in srgb, var(--dark-0) 10%, transparent), rgba(17, 17, 17, 0.65)),
            radial-gradient(circle at center, transparent 30%, rgba(0, 0, 0, 0.6) 100%);
        pointer-events: none;
    }
}

.banner-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

.banner-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 3rem;
}

.banner-header {
    margin: 0;
    color: var(--standard-white);
    font-size: var(--banner-header-title);
    font-weight: 900;
    text-shadow: var(--home-banner-text-shadow);
}

.banner-desc {
    margin: 0;
    color: var(--standard-white);
    font-size: 1.1rem;
    font-weight: 800;
    font-style: italic;
    text-shadow: var(--home-banner-text-shadow);
}

.home-h-links {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    z-index: 1;
    display: var(--home-links-visibility);
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem 4rem;
    width: max-content;
    font-size: 1.1rem;
    transform: translateX(-50%);
    white-space: nowrap;

    /* Phones hide the links entirely (--home-links-visibility); tablets get two rows */
    & .home-h-links-break {
        display: none;

        @media (width < 1024px) {
            display: block;
            flex-basis: 100%;
            height: 0.5rem;
        }
    }

    & a {
        color: var(--inactive-text);
        font-weight: 800;
        text-decoration: none;
        transition: var(--site-transition);

        &:hover {
            color: var(--standard-white);
            scale: 1.05;
            cursor: pointer;
            text-shadow: var(--small-text-glow);
        }
    }
}
</style>
