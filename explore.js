// GSAP
gsap.registerPlugin(ScrollTrigger);

/* INTRO ANIMATION */
const tl = gsap.timeline();

tl.to(".intro-text span", {
  opacity: 1,
  y: 0,
  stagger: 0.1,
  duration: 0.6
})
.to(".intro", {
  y: "-100%",
  duration: 1,
  delay: 0.5
})
.set(".intro", { display: "none" });


// Scroll to Explore
document.getElementById("exploreBtn").addEventListener("click", () => {
  document.getElementById("explore").scrollIntoView({
    behavior: "smooth"
  });
});


// Explore Animation
gsap.utils.toArray(".word-section").forEach((section) => {

  // Section animation
  gsap.from(section, {
    opacity: 0,
    y: 100,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play reverse play reverse"
    }
  });

  // Letter animation
  gsap.from(section.querySelectorAll(".letter-item"), {
    opacity: 0,
    y: 60,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out",
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      end: "bottom 30%",
      toggleActions: "play reverse play reverse"
    }
  });

});