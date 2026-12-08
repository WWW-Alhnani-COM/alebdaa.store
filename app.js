const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");
function filterProducts(filter) {
  productCards.forEach(card => {
    card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
  });
  filterButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === filter));
}
filterButtons.forEach(button => button.addEventListener("click", () => filterProducts(button.dataset.filter)));
document.querySelectorAll(".collection-card[data-filter]").forEach(card => {
  card.addEventListener("click", () => filterProducts(card.dataset.filter));
});

const phone = "967782998008";
const defaultMessage = "مرحباً مشغل الإبداع للعبايات، أرغب بطلب العباية التالية من المتجر:";
document.querySelectorAll(".product-order").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product || "إحدى العبايات";
    const message = `${defaultMessage}\n${product}\nأرجو تزويدي بالسعر والتوفر والمقاسات المتاحة.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
});

document.querySelectorAll('a[href="#shipping"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.querySelector(".shipping-strip")?.scrollIntoView({behavior:"smooth"});
  });
});

/* Accessible reveal-on-scroll motion for key storefront sections and cards. */
const revealTargets = document.querySelectorAll(
  ".section-heading, .collection-card, .product-card, .wholesale-content, .wholesale-stamp, .about-art, .about-copy, .size-intro, .size-table-wrap, .shipping-strip > div, .footer-brand, .footer-column"
);
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${(index % 4) * 65}ms`;
    revealObserver.observe(element);
  });
}
