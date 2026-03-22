document.addEventListener("DOMContentLoaded", () => {
    const animatedNodes = document.querySelectorAll("[data-animate]");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        animatedNodes.forEach((node, index) => {
            node.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
            observer.observe(node);
        });
    } else {
        animatedNodes.forEach((node) => node.classList.add("is-visible"));
    }
});
