var textWrapper = document.querySelector('.ml12');

textWrapper.innerHTML = textWrapper.textContent.replace(
    /\s/g,
    "<span class='letter'>$&</span>"
);

anime.timeline().add({
    targets: ".ml12 .letter",
    translateY: [100, 0],
    translateZ: 0,
    opacity: [0, 1],
    easing: "easeOutExpo",
    duration: 800,
    delay: (el, i) => 500 + 30 * i,
});

TweenMax.from(".left", 1.5, {
    left: "-50%",
    ease: Expo.easeInOut,
    delay: 1.2,
});
TweenMax.from(".header h1", 1.5, {
    left: "-140%",
    ease: Expo.easeInOut,
    delay: 1.2,
});
TweenMax.staggerFrom(
    ".images > div",
    1.0,
    {
        y: "60",
        opacity: 0,
        ease: Power2.easeOut,
        delay: 2.5,
    },
    0.15
);

TweenMax.staggerFrom(
    ".header > p",
    1.0,
    {
        y: "60",
        opacity: 0,
        ease: Power2.easeOut,
        delay: 2.2,
    },
    0.15
);

TweenMax.from(".link", 1, {
    opacity: 0,
    ease: SteppedEase.config(1),
    repeat: -1,
    repeatDelay: 0.2,
    delay: 4.0,
});