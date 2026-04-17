// INTRO ANIMATION
const introTl = gsap.timeline();

introTl

  // Animate letters
  .to(".intro-text span", {
    opacity: 1,
    y: 0,
    stagger: 0.08,
    duration: 0.6,
    ease: "power3.out"
  })

  // Pause
  .to({}, { duration: 0.5 })

  // Slide intro up
  .to(".intro", {
    y: "-100%",
    duration: 1.2,
    ease: "power4.inOut"
  })

  // Remove intro
  .set(".intro", {
    display: "none"
  });



/* DIGITAL SERVICES ANIMATION */

/* First 3 Cards */
gsap.to(".dm-card:nth-child(-n+3)", {
  scrollTrigger: {
    trigger: ".digital-services",
    start: "top 70%",
    toggleActions: "play reverse play reverse"
  },
  opacity: 1,
  y: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out"
});

/* Next 3 Cards */
gsap.to(".dm-card:nth-child(n+4)", {
  scrollTrigger: {
    trigger: ".digital-services",
    start: "top 45%",
    toggleActions: "play reverse play reverse"
  },
  opacity: 1,
  y: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out"
});