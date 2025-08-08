  // Initialize Lenis
  const lenis = new Lenis({
    duration: 1.7,
    smooth: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

 document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin,ScrollTrigger)

gsap.from('#title',{
    y:-100,
    opacity:0,
    ease:'expo.inOut',
    duration:1.5
})
gsap.from('.bounce',{
      y:-100,
    opacity:0,
    ease:'bounce',
    duration:1.5,
    stagger:'0.5',
    delay:0.5,
    repeat:-1,
    repeatDelay:1
})
gsap.from('.fadeup',{
    y:100,
    opacity:0,
    ease:'expo.inOut',
    stagger:0.06

})
gsap.to('.scramble-text',{
    scrollTrigger:{
         trigger: '#sec2',
         start:'5% center',
         delay:1,     
         
    },
    duration:2,
    scrambleText:'At Traverse Tours, we’re more than just a travel agency — we’re your trusted partners in exploration. Our passion lies in crafting journeys that go beyond the ordinary, revealing the many layers of the world through meaningful and unforgettable experiences.Whether you seek adventure,relaxation.',
     
})
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const planeAnimation = gsap.timeline({
  scrollTrigger: {
    trigger: "#animation-container",
    start: "top top",
    end: "+=4200",
    scrub: 1,
    pin: true,
    // Remove in production
    anticipatePin: 3
  }
});

// Define the flight path points (in pixels or viewport units)
const flightPath = [
  { x: "0vw", y: "0vh" },              // Start position
  { x: "50vw", y: "70vh",rotation: 360 },            // Takeoff curve
  { x: "-10vw", y: "180vh",rotation: -10 },           // First turn
  { x: "60vw", y: "290vh" ,rotation: 100},           // Sweeping curve
  { x: "-10vw", y: "400vh" ,rotation: -10},            // Turn back
  { x: "50vw", y: "480vh" ,rotation: 30},           // Final approach
  { x: "-10vw", y: "580vh", rotation: 360 } // Spiral landing
];

planeAnimation.to("#plane", {
  motionPath: {
    path: flightPath,
    curviness: 1.5,
    autoRotate: true // Adjust for smoother curves (0=linear, 2=very curvy)
    // Plane automatically points along the path
  },
  ease: "none" // Let ScrollTrigger handle easing
});
// Interactive 3D Tilt Effect
document.querySelectorAll('.hologram-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5
    });
  });
  
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 1
    });
  });
});

 })
// const images = ['sec3.jpg', 'sec4.jpg', 'sec5.jpg', 'sec6.webp'];
// let index = 0;

// function changeBg() {
//   gsap.to('.sec3p, .secp4, .secp5, .secp6', {
//     opacity: 0,
//     duration: 0.2,
//     onComplete: () => { 
//       index = (index + 1) % images.length;
//       const elements = document.querySelectorAll('.sec3p, .secp4, .secp5, .secp6');
      
//       elements.forEach(el => {
//         el.style.backgroundImage = `url('${images[index]}')`;
//       });

//       gsap.to(elements, {
//         opacity: 1,
//         duration: 0.2,
//         onComplete: () => {
//           setTimeout(changeBg, 3000);
//         }
//       });
//     }
//   });
// }

// changeBg();


