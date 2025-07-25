// Animate nav bar on page load
gsap.from(".fade-in", {
    opacity: 0,
    y: -50,
    duration: 1,
    ease: "power2.out"
  });
  
  // Animate sections on scroll
  gsap.utils.toArray(".fade-in-up").forEach((section, i) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
      },
      opacity: 0,
      y: 50,
      duration: 1,
      delay: i * 0.2,
      ease: "power2.out"
    });
  });
  