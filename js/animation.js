let rightAnimatedBlocks = document.querySelectorAll('.right-animation')
let leftAnimatedBlocks = document.querySelectorAll('.left-animation')
let topAnimatedBlocks = document.querySelectorAll('.top-animation')
let bottomAnimatedBlocks = document.querySelectorAll('.bottom-animation')
let partnerAnimationBlocks = document.querySelectorAll('.partner-animation')
let articleAnimationBlocks = document.querySelectorAll('.article-animation')
let counters =  document.querySelectorAll('.counter');
const fadeAnimation = document.querySelector('.fade-animation')
let partnerDelay = 0
let articleDelay = 0

gsap.from(fadeAnimation, {
    scrollTrigger: {
        trigger: fadeAnimation,
        start: "50% bottom",
        toggleActions: "play none none none"
    },
    opacity: 0,
    duration: 1,
    delay: .5
});

for (const rightAnimatedBlock of rightAnimatedBlocks) {
    gsap.from(rightAnimatedBlock, {
        scrollTrigger: {
            trigger: rightAnimatedBlock,
            start: "50% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        x: 300,
        duration: .7,
        delay: .1
    });
}
for (const leftAnimatedBlock of leftAnimatedBlocks) {
    gsap.from(leftAnimatedBlock, {
        scrollTrigger: {
            trigger: leftAnimatedBlock,
            start: "50% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        x: -300,
        duration: .7,
        delay: .1
    });
}
for (const topAnimatedBlock of topAnimatedBlocks) {
    gsap.from(topAnimatedBlock, {
        scrollTrigger: {
            trigger: topAnimatedBlock,
            start: "20% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: -100,
        duration: .7,
        delay: .1
    });
}
for (const bottomAnimatedBlock of bottomAnimatedBlocks) {
    gsap.from(bottomAnimatedBlock, {
        scrollTrigger: {
            trigger: bottomAnimatedBlock,
            start: "20% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 100,
        duration: .7,
        delay: .1
    });
}
for (const partnerAnimationBlock of partnerAnimationBlocks) {
    partnerDelay = partnerDelay+.3
    gsap.from(partnerAnimationBlock, {
        scrollTrigger: {
            trigger: partnerAnimationBlock,
            start: "20% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 100,
        duration: .7,
        delay: partnerDelay
    });
}
for (const articleAnimationBlock of articleAnimationBlocks) {
    articleDelay = articleDelay+.3
    gsap.from(articleAnimationBlock, {
        scrollTrigger: {
            trigger: articleAnimationBlock,
            start: "20% bottom",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 100,
        duration: .7,
        delay: articleDelay
    });
}

counters.forEach(counter => {
    const finalValue = parseInt(counter.dataset.count, 10);
    const obj = { val: 0 };

    gsap.to(obj, {
      val: finalValue,
      duration: 2,
      ease: "power1.out",
      scrollTrigger: {
        trigger: counter,
        start: "20% bottom",
        toggleActions: "play none none none", 
      },
      onUpdate: () => {
        counter.innerText = Math.floor(obj.val).toLocaleString();
      }
    });
  });