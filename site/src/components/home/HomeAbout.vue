<script setup lang="ts">
import { ref } from 'vue';
import { useRevealOnScroll } from '@/composables/useRevealOnScroll';

import AboutModal from '@/components/footer/AboutModal.vue';

const props = defineProps<{
    id: string;
}>();

const sectionRef = ref<HTMLElement | null>(null);
const isVisible = useRevealOnScroll(sectionRef);
</script>
<template>
    <section
        :id="props.id"
        ref="sectionRef"
        class="home-about-container"
    >
        <div
            class="home-about-content reveal"
            :class="{ visible: isVisible }"
        >
            <div class="home-about-header">
                <h2>About</h2>
                <AboutModal v-slot="{ open }">
                    <button
                        type="button"
                        class="home-about-link"
                        @click="open"
                    >
                        Learn more ➞
                    </button>
                </AboutModal>
            </div>

            <div class="home-about-cards">
                <div class="home-about-card hac-dbdfc">
                    <h3>What is DBD Flashcards?</h3>
                    <p>
                        A Dead by Daylight study tool and wiki. Quiz yourself with up-to-date perks, add-ons, and more
                        across killer and survivor.
                    </p>
                </div>
                <div class="home-about-card hac-gh">
                    <h3>Contributing</h3>
                    <p>This project is open source, which allows anyone to view, modify, and distribute it.</p>
                    <a
                        class="home-about-link"
                        href="https://github.com/JManion32/dbd-flashcards"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View on GitHub ➞
                    </a>
                </div>
                <div class="home-about-card hac-ttv">
                    <h3>Connect</h3>
                    <p>Have ideas or feedback? Enjoy Dead by Daylight? Consider checking out my Twitch!</p>
                    <a
                        class="home-about-link"
                        href="https://www.twitch.tv/the_jman32"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        twitch.tv/the_jman32 ➞
                    </a>
                </div>
            </div>

            <p class="home-about-disclaimer">
                DBD Flashcards is an unofficial fan project. Dead by Daylight assets © Behaviour Interactive.
            </p>
        </div>
    </section>
</template>
<style scoped>
.home-about-container {
    scroll-margin-top: 6rem;
    margin-top: 3rem;
    width: var(--home-section-width);
    margin-bottom: 6rem;
}

.home-about-content {
    display: flex;
    flex-direction: column;
}

.home-about-header {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    & h2 {
        margin: 0;
        color: var(--standard-white);
        font-size: var(--home-section-header);
        font-weight: 900;
        text-shadow: var(--large-text-glow);
    }
}

.home-about-cards {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-top: 1.5rem;

    @media (width >= 1024px) {
        grid-template-columns: repeat(3, 1fr);
    }
}

.home-about-card {
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    border-radius: 1rem;

    & h3 {
        margin: 0;
        color: var(--standard-white);
        font-size: 1.35rem;
        font-weight: 900;
    }

    & > p {
        margin: 0.75rem 0 0;
        color: var(--inactive-text);
        font-weight: 600;
        font-size: 1rem;
        line-height: 1.5;
    }

    /* Push the link to the bottom so links line up across the row */
    & .home-about-link {
        margin-top: auto;
        padding-top: 1.25rem;
        align-self: flex-start;
    }
}

/* Brand-tinted cards, same treatment as TestKnowledge's gold box */
.hac-dbdfc,
.hac-gh,
.hac-ttv {
    background:
        radial-gradient(
            circle at 100% 100%,
            color-mix(in srgb, var(--card-accent) 12%, transparent) 0%,
            transparent 60%
        ),
        color-mix(in srgb, var(--card-accent) 4%, var(--dark-1));
    border: 1px solid color-mix(in srgb, var(--card-accent) 25%, transparent);

    & .home-about-link {
        color: var(--card-accent);

        &:hover {
            color: color-mix(in srgb, var(--card-accent) 55%, var(--standard-white));
            text-shadow: 0 0 0.75rem var(--card-accent);
        }
    }
}

.hac-dbdfc {
    --card-accent: var(--dark-4);
}

.hac-gh {
    --card-accent: var(--github-color);
}

.hac-ttv {
    --card-accent: var(--twitch-color);
}

.home-about-link {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    font-size: 1rem;
    transition: var(--site-transition);
    color: var(--dim-text);
    text-decoration: none;

    &:hover {
        scale: 1.05;
        color: var(--standard-white);
        text-shadow: var(--small-text-glow);
    }
}

.home-about-disclaimer {
    margin: 2.5rem 0 0;
    text-align: center;
    font-size: 0.85rem;
    font-style: italic;
    color: var(--inactive-text);
}
</style>
