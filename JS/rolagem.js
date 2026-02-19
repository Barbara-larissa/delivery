document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".carrossel").forEach(carrossel => {

        const id = carrossel.id;
        const prev = document.querySelector(`[data-prev="${id}"]`);
        const next = document.querySelector(`[data-next="${id}"]`);

        if (!prev || !next) return;

        const getStep = () => {
            const item = carrossel.querySelector(".dish-item");
            return item ? item.getBoundingClientRect().width + 30 : 300;
        };

        next.onclick = () => carrossel.scrollBy({ left: getStep(), behavior: "smooth" });
        prev.onclick = () => carrossel.scrollBy({ left: -getStep(), behavior: "smooth" });
    });

});
