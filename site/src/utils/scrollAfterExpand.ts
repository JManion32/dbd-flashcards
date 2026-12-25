/* Runs `scroll` once a .collapse section (collapse.css) has finished opening, so the scroll reaches the
   section's full height instead of where it was mid-animation. Pass it `smooth`: with reduced motion
   there's no animation to wait for, and it's false so the scroll jumps instead of gliding. */
export function scrollAfterExpand(collapse: HTMLElement, scroll: (smooth: boolean) => void) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
        // Wait a frame for the section to render open
        requestAnimationFrame(() => scroll(false));
        return;
    }

    const onEnd = (event: TransitionEvent) => {
        if (event.target !== collapse || event.propertyName !== 'grid-template-rows') return;
        collapse.removeEventListener('transitionend', onEnd);
        // Closed again before it finished opening: stay put
        if (collapse.classList.contains('open')) scroll(true);
    };
    collapse.addEventListener('transitionend', onEnd);
}
