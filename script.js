const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

/* WHATSAPP NUMARASI */

const phoneNumber = "905421341282";

const whatsappLink = document.getElementById("whatsappLink");

if (/^90\d{10}$/.test(phoneNumber)) {
    const message = "Merhaba OzzyHQ, web tasarım hizmetleriniz hakkında bilgi almak istiyorum.";

    whatsappLink.href =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
} else {
    whatsappLink.removeAttribute("href");
    whatsappLink.removeAttribute("target");
    whatsappLink.style.display = "none";
    console.warn("WhatsApp numarası yapılandırılmadı.");
}

/* SAYFA KAYDIRMA ANİMASYONLARI */

const elements = document.querySelectorAll(
    ".about-grid, .section-heading, .service-item, .project-card, .process-grid article, .contact-content"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elements.forEach(element => observer.observe(element));
}