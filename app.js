const slides = [...document.querySelectorAll(".slider__item")];
console.log(slides);

slides.forEach((slide) => {
    slide.addEventListener("click", () => {
        const activeSlide = document.querySelector(".slider__item.active");

        const activeSlideProperties = activeSlide.getBoundingClientRect();

        const slideProperties = slide.getBoundingClientRect();

        activeSlide.style.cssText = `
            width:${slideProperties.width}px;
            height:${slideProperties.height}px;
            top:${slideProperties.top}px;
            left:${slideProperties.left}px
        `;

        slide.style.cssText = `
            width:${activeSlideProperties.width}px;
            height:${activeSlideProperties.height}px;
            top:${activeSlideProperties.top}px;
            left:${activeSlideProperties.left}px
        `;

        activeSlide.classList.remove("active");
        slide.classList.add("active");
    });
});