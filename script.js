/* ===============================
   SCROLL PROGRESS
================================*/
const progressBar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / scrollHeight) * 100 + "%";
});

/* ===============================
   REVEAL ANIMATIONS
================================*/
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.2 });
reveals.forEach(el => observer.observe(el));

/* ===============================
   COUNTER ANIMATION
================================*/
const counters = document.querySelectorAll(".counter-box h2, .domain-count");
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-count");
    const count = +counter.innerText;
    const increment = target / 200;
    if(count < target){
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  }
  updateCount();
});

/* ===============================
   DOMAIN CARDS ANIMATION
================================*/
const cards = document.querySelectorAll(".card");
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.2 });
cards.forEach(card => cardObserver.observe(card));

/* ===============================
   TESTIMONIALS ANIMATION
================================*/
const testimonials = document.querySelectorAll(".testimonial-card");
const testimonialObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.3 });
testimonials.forEach(t => testimonialObserver.observe(t));

/* ===============================
   ACHIEVEMENTS ANIMATION
================================*/
const achievements = document.querySelectorAll(".achievement-card");
const achievementObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.3 });
achievements.forEach(a => achievementObserver.observe(a));

/* ===============================
   FAQ TOGGLE
================================*/
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

/* ===============================
   CUSTOM CURSOR
================================*/
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

/* ===============================
   SECTION INDICATOR
================================*/
const sections = document.querySelectorAll("section");
const dots = document.querySelectorAll(".section-indicator span");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if(scrollY >= sectionTop - 60){
      current = section.getAttribute("id");
    }
  });
  dots.forEach(dot => {
    dot.classList.remove("active");
    if(dot.getAttribute("data-target") === "#" + current){
      dot.classList.add("active");
    }
  });
});
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    const target = document.querySelector(dot.getAttribute("data-target"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

/* ===============================
   AI CHAT TOGGLE
================================*/
const chatToggle = document.querySelector(".chat-toggle");
const chatBox = document.querySelector(".chat-box");
chatToggle.addEventListener("click", () => {
  chatBox.classList.toggle("active");
});

/* ===============================
   HERO NEURON ANIMATION
================================*/
const canvas = document.getElementById("neurons");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const neurons = [];
const neuronCount = 70;

for(let i=0; i<neuronCount; i++){
  neurons.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    vx: (Math.random()-0.5)*0.5,
    vy: (Math.random()-0.5)*0.5,
    size: Math.random()*2+1
  });
}

function animateNeurons(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  neurons.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;
    if(n.x<0 || n.x>canvas.width) n.vx *= -1;
    if(n.y<0 || n.y>canvas.height) n.vy *= -1;

    ctx.beginPath();
    ctx.arc(n.x,n.y,n.size,0,Math.PI*2);
    ctx.fillStyle = "rgba(96,165,250,0.7)";
    ctx.fill();

    neurons.forEach(other => {
      const dx = n.x-other.x;
      const dy = n.y-other.y;
      const distance = Math.sqrt(dx*dx + dy*dy);
      if(distance < 100){
        ctx.beginPath();
        ctx.moveTo(n.x,n.y);
        ctx.lineTo(other.x,other.y);
        ctx.strokeStyle = "rgba(96,165,250,"+(1-distance/100)*0.2+")";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });
  });
  requestAnimationFrame(animateNeurons);
}
animateNeurons();

/* ===============================
   FORM SUBMISSION
================================*/
function submitForm(e){
  e.preventDefault();
  alert("Form submitted successfully!");
  e.target.reset();
}
