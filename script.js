
/* =========================================================
   MENU MOBILE
========================================================= */

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
  menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
  });
}

/* =========================================================
   TUTUP MENU SAAT LINK DIKLIK
========================================================= */

document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    menuIcon?.classList.remove("bx-x");
    navbar?.classList.remove("active");
  });
});

/* =========================================================
   HEADER STICKY
========================================================= */

const header = document.querySelector(".header");

window.addEventListener(
  "scroll",
  () => {
    header?.classList.toggle("sticky", window.scrollY > 100);
  },
  { passive: true }
);

/* =========================================================
   ACTIVE NAVBAR
========================================================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

function updateActiveNavbar() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionBottom
    ) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current
    );
  });
}

window.addEventListener("scroll", updateActiveNavbar, {
  passive: true,
});

updateActiveNavbar();

/* =========================================================
   TYPING EFFECT
========================================================= */

const typing = document.querySelector(".typing");

const words = [
  "Web Developer",
  "Web Designer",
  "Programmer",
  "RPL Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typing) return;

  const currentWord = words[wordIndex];

  if (!deleting) {
    charIndex++;
    typing.textContent = currentWord.substring(0, charIndex);
  } else {
    charIndex--;
    typing.textContent = currentWord.substring(0, charIndex);
  }

  let speed = deleting ? 70 : 120;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1500;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

/* =========================================================
   CONTACT FORM - EMAIL
========================================================= */

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {
      if (formStatus) {
        formStatus.textContent = "Mohon lengkapi semua kolom.";
      }
      return;
    }

    const emailTujuan = "peteroctav7@gmail.com";

    const isiPesan =
      "Nama: " + name + "\n" +
      "Email pengirim: " + email + "\n\n" +
      "Pesan:\n" + message;

    const mailtoLink =
      "mailto:" + emailTujuan +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(isiPesan);

    if (formStatus) {
      formStatus.textContent =
        "Membuka aplikasi email. Silakan tekan Kirim di aplikasi email kamu.";
    }

    window.location.href = mailtoLink;
  });
}

/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
  ".heading, .about-container, .school-container, " +
  ".skill-box, .project, .certificate-card, .contact form"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {
  revealElements.forEach((element) => {
    element.classList.add("show");
  });
}

/* =========================================================
   DARK MODE & LIGHT MODE
========================================================= */

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle?.querySelector("i");

// Mengambil tema yang tersimpan
let savedTheme = null;

try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
  console.warn("Penyimpanan tema tidak tersedia.", error);
}

// Mengatur tema awal
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
}

// Memperbarui ikon tema
function updateThemeIcon() {
  if (!themeToggle || !themeIcon) return;

  const isLight = document.body.classList.contains("light-mode");

  if (isLight) {
    themeIcon.className = "bx bx-sun";

    themeToggle.setAttribute(
      "aria-label",
      "Aktifkan mode gelap"
    );

    themeToggle.setAttribute(
      "title",
      "Ganti ke mode gelap"
    );

  } else {
    themeIcon.className = "bx bx-moon";

    themeToggle.setAttribute(
      "aria-label",
      "Aktifkan mode terang"
    );

    themeToggle.setAttribute(
      "title",
      "Ganti ke mode terang"
    );
  }
}

// Menjalankan tema awal
updateThemeIcon();

// Mengganti tema saat tombol diklik
themeToggle?.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  const isLight = document.body.classList.contains("light-mode");

  // Menyimpan tema
  try {
    localStorage.setItem(
      "portfolio-theme",
      isLight ? "light" : "dark"
    );
  } catch (error) {
    console.warn("Tema tidak dapat disimpan.", error);
  }

  // Memperbarui ikon
  updateThemeIcon();

});
