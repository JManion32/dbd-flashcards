<script setup lang="ts">
const memeImages = Object.values(
    import.meta.glob<string>('@/assets/meme-images/*.{png,jpg,jpeg,webp,gif}', {
        eager: true,
        import: 'default',
    }),
);

const cursedImage = memeImages[Math.floor(Math.random() * memeImages.length)];
</script>

<template>
    <div class="no-match-container">
        <img
            class="no-match-img"
            :src="cursedImage"
        />
        <p class="no-matches">No results found...</p>
    </div>
</template>

<style scoped>
.no-match-container {
    margin-top: 3rem;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.no-match-img {
    height: 20rem;
    width: 20rem;
    object-fit: contain;
}

.no-matches {
    color: var(--dim-text);
    font-style: italic;
    font-size: 1.2rem;
    font-weight: 700;
}
</style>
