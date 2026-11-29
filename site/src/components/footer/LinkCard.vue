<script setup lang="ts">
defineProps<{
    href: string;
    img: string;
    title: string;
    desc: string;
    color: string;
}>();
</script>

<template>
    <a
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        class="link-card"
        :style="{
            '--link-color': color,
        }"
    >
        <img
            class="link-card-img"
            :src="img"
            :alt="title"
        />
        <div class="link-card-content">
            <p class="link-card-title">{{ title }}</p>
            <p class="link-card-desc">{{ desc }}</p>
        </div>
    </a>
</template>

<style scoped>
.link-card {
    display: flex;
    flex-direction: row;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--link-card-width);
    height: var(--link-card-height);
    padding: 1rem;
    gap: 2rem;
    margin: 2rem auto 0;
    text-decoration: none;
    border: 2px solid var(--link-color);

    /* color-mix so `color` can be a CSS var, not just a hex */
    background: color-mix(in srgb, var(--link-color) 7%, transparent);
    border-radius: 1rem;
    transition: var(--site-transition);

    &:hover {
        scale: 1.05;
        box-shadow: 0 0 1.5rem var(--link-color);
    }
}

.link-card-img {
    border-radius: 1rem;
    height: auto;
    height: 5rem;
    width: 5rem;
}

.link-card-content {
    color: var(--standard-white);
}

.link-card-title {
    margin: 0;
    font-size: var(--link-card-title);
}

.link-card-desc {
    margin: 0.75rem 0 0;
}
</style>
