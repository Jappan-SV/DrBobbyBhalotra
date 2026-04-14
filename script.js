const doc = document;
const body = doc.body;

const preloader = doc.querySelector(".preloader");
const pageTransition = doc.querySelector(".page-transition");
const menuToggle = doc.querySelector(".menu-toggle");
const siteNav = doc.querySelector(".site-nav");
const siteHeader = doc.querySelector(".site-header");
const scrollProgress = doc.querySelector(".scroll-progress");
const backToTop = doc.querySelector(".back-to-top");

const revealNodes = doc.querySelectorAll(".reveal");
const counterNodes = doc.querySelectorAll("[data-count]");
const parallaxNodes = doc.querySelectorAll("[data-parallax]");
const orbNodes = doc.querySelectorAll(".hero-orb");
const magneticButtons = doc.querySelectorAll(".magnetic");

const testimonialNodes = doc.querySelectorAll(".testimonial");
const prevTestimonial = doc.querySelector(".slider-btn.prev");
const nextTestimonial = doc.querySelector(".slider-btn.next");

const filterButtons = doc.querySelectorAll(".filter-btn");
const expertCards = doc.querySelectorAll(".expert-card");
const concernCards = doc.querySelectorAll(".expert-card[data-concern]");

const horizontalTrack = doc.querySelector(".scroll-track");
const appointmentForm = doc.querySelector("#appointmentForm");
const formNote = doc.querySelector("#formNote");
const concernSelect = doc.querySelector("#concern");
const REQUEST_EMAIL = "jappanvohra@outlook.com";

const yearNode = doc.querySelector("#year");

body.classList.add("is-loading");

const finishLoader = () => {
  if (preloader) preloader.classList.add("hide");
  body.classList.remove("is-loading");
};

window.addEventListener("load", finishLoader);
setTimeout(finishLoader, 1500);

if (yearNode) yearNode.textContent = String(new Date().getFullYear());

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const pageId = body.dataset.page;
if (pageId) {
  doc.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === pageId) link.classList.add("active");
  });
}

doc.querySelectorAll("a[data-transition]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    const samePageHash = href.includes(".html#");
    if (samePageHash) return;
    event.preventDefault();
    body.classList.add("page-leave");
    if (pageTransition) pageTransition.style.opacity = "1";
    setTimeout(() => {
      window.location.href = href;
    }, 260);
  });
});

const scrollHandler = () => {
  const root = doc.documentElement;
  const maxScroll = root.scrollHeight - root.clientHeight;
  const ratio = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${ratio}%`;
  if (backToTop) backToTop.classList.toggle("show", window.scrollY > 420);
  if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 32);

  parallaxNodes.forEach((node) => {
    const speed = Number(node.dataset.parallax || "0");
    node.style.transform = `translateY(${window.scrollY * speed}px)`;
  });

  if (horizontalTrack) {
    const trackParent = horizontalTrack.closest(".gallery-wrap");
    if (!trackParent) return;
    const rect = trackParent.getBoundingClientRect();
    const progress = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0), 1);
    horizontalTrack.style.transform = `translateX(${(progress - 0.5) * -120}px)`;
  }
};

window.addEventListener("scroll", scrollHandler, { passive: true });
scrollHandler();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);
revealNodes.forEach((node) => revealObserver.observe(node));

const countUp = (node) => {
  const target = Number(node.dataset.count || "0");
  if (!target) return;
  const startTime = performance.now();
  const duration = 1300;
  const tick = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(target * progress);
    node.textContent = `${value}${target >= 10000 ? "+" : ""}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      countUp(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.45 }
);
counterNodes.forEach((node) => counterObserver.observe(node));

window.addEventListener("mousemove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 14;
  const y = (event.clientY / window.innerHeight - 0.5) * 14;
  orbNodes.forEach((orb, index) => {
    const factor = (index + 1) * 0.35;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });
  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

if (testimonialNodes.length) {
  let current = 0;
  const show = (index) => {
    testimonialNodes.forEach((item) => item.classList.remove("active"));
    testimonialNodes[index].classList.add("active");
  };
  const next = () => {
    current = (current + 1) % testimonialNodes.length;
    show(current);
  };
  const prev = () => {
    current = (current - 1 + testimonialNodes.length) % testimonialNodes.length;
    show(current);
  };

  let auto = setInterval(next, 4600);
  nextTestimonial?.addEventListener("click", () => {
    next();
    clearInterval(auto);
    auto = setInterval(next, 4600);
  });
  prevTestimonial?.addEventListener("click", () => {
    prev();
    clearInterval(auto);
    auto = setInterval(next, 4600);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    expertCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden-card", !show);
    });
  });
});

const openContactWithConcern = (concern) => {
  const query = encodeURIComponent(concern || "Other");
  body.classList.add("page-leave");
  if (pageTransition) pageTransition.style.opacity = "1";
  setTimeout(() => {
    window.location.href = `contact.html?concern=${query}#appointment`;
  }, 260);
};

concernCards.forEach((card) => {
  card.addEventListener("click", () => {
    openContactWithConcern(card.dataset.concern);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openContactWithConcern(card.dataset.concern);
  });
});

if (appointmentForm && formNote) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.className = "form-note";
    if (!appointmentForm.checkValidity()) {
      formNote.textContent = "Please complete all required fields correctly.";
      formNote.classList.add("error");
      return;
    }

    const formData = new FormData(appointmentForm);
    const fullName = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const concern = String(formData.get("concern") || "").trim();
    const clinic = String(formData.get("clinic") || "").trim();
    const notes = String(formData.get("message") || "").trim();

    const subject = `New Consultation Request - ${fullName}`;
    const bodyContent = [
      "New consultation request:",
      "",
      `Full Name: ${fullName}`,
      `Phone Number: ${phone}`,
      `Primary Concern: ${concern}`,
      `Preferred Clinic: ${clinic}`,
      `Notes: ${notes || "N/A"}`
    ].join("\n");

    const mailtoUrl = `mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;
    formNote.textContent = "Opening your email app with this request draft...";
    formNote.classList.add("success");
    window.location.href = mailtoUrl;
  });
}

if (concernSelect) {
  const params = new URLSearchParams(window.location.search);
  const concern = params.get("concern");
  if (concern) {
    const options = Array.from(concernSelect.options);
    const match = options.find((opt) => opt.value.toLowerCase() === concern.toLowerCase());
    concernSelect.value = match ? match.value : "Other";
    const appointmentSection = doc.querySelector("#appointment");
    if (appointmentSection) {
      setTimeout(() => {
        appointmentSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 140);
    }
  }
}
