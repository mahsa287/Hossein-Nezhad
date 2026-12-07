// تغییر حالت روز و شب؛ انتخاب کاربر بین صفحات حفظ می‌شود
(() => {
  const themeButton = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const savedTheme = (() => {
    try { return localStorage.getItem('hn-site-theme'); }
    catch (_) { return null; }
  })();

  function applyTheme(theme) {
    const isLight = theme === 'light';
    root.dataset.theme = isLight ? 'light' : 'dark';
    document.body.dataset.theme = isLight ? 'light' : 'dark';
    if (themeMeta) themeMeta.setAttribute('content', isLight ? '#eaf6ff' : '#080d17');
    if (themeButton) {
      themeButton.setAttribute('aria-pressed', String(isLight));
      themeButton.setAttribute('aria-label', isLight ? 'تغییر به حالت شب' : 'تغییر به حالت روز');
      themeButton.title = isLight ? 'تغییر به حالت شب' : 'تغییر به حالت روز';
      const icon = themeButton.querySelector('.theme-toggle-icon');
      const label = themeButton.querySelector('.theme-toggle-text');
      if (icon) icon.textContent = isLight ? '☾' : '☀';
      if (label) label.textContent = isLight ? 'حالت شب' : 'حالت روز';
    }
  }

  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
  if (themeButton) {
    themeButton.addEventListener('click', () => {
      const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try { localStorage.setItem('hn-site-theme', nextTheme); } catch (_) {}
    });
  }
})();

// منوی موبایل
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

// نمایش بزرگ تصاویر گالری
const lightbox = document.querySelector("#lightbox");
if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector("p");
  const closeButton = lightbox.querySelector(".lightbox-close");
  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.dataset.image;
      lightboxImage.alt = item.dataset.title || "تصویر نمونه‌کار";
      lightboxCaption.textContent = item.dataset.title || "";
      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    });
  });
  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
}

// فعال‌سازی لینک‌های منو هنگام اسکرول صفحه اصلی
const sections = document.querySelectorAll("main section[id]");
if (navigation && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;
        navigation.querySelectorAll("a").forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
      }
    });
  }, { threshold: 0.25 });
  sections.forEach(section => observer.observe(section));
}

// اسلایدشو صفحه اصلی؛ هر دو ثانیه
const heroSlider = document.querySelector("#heroSlider");
if (heroSlider) {
  const heroImages = [
    "project-01.jpg",
    "project-02.jpg",
    "project-03.jpg",
    "project-04.jpg",
    "project-05.jpg",
    "project-06.jpg",
    "project-07.jpg",
    "project-08.jpg",
    "project-09.jpg",
    "project-10.jpg",
    "project-11.jpg",
    "project-12.jpg",
    "project-13.jpg",
    "project-14.jpg",
    "project-15.jpg",
    "project-16.jpg",
    "project-17.jpg",
    "project-18.jpg",
    "project-19.jpg",
    "project-20.jpg",
    "project-21.jpg",
    "project-22.jpg",
    "project-23.jpg",
    "project-24.jpg"
  ];
  heroImages.slice(1).forEach(src => { const img = new Image(); img.src = src; });
  let currentImage = 0;
  window.setInterval(() => {
    heroSlider.classList.add("changing");
    window.setTimeout(() => {
      currentImage = (currentImage + 1) % heroImages.length;
      heroSlider.src = heroImages[currentImage];
      heroSlider.classList.remove("changing");
    }, 350);
  }, 2000);
}

// فرم درخواست همکاری از طریق پیامک
const collabForm = document.querySelector("#collabForm");
if (collabForm) {
  collabForm.addEventListener("submit", event => {
    event.preventDefault();
    const fullName = document.querySelector("#fullName").value.trim();
    const age = Number(document.querySelector("#age").value);
    const specialty = document.querySelector("#specialty").value.trim();
    if (!fullName || !specialty || !Number.isInteger(age) || age < 18 || age > 100) {
      alert("لطفاً نام، سن معتبر و تخصص خود را وارد کنید.");
      return;
    }
    const message = `درخواست همکاری با مجموعه ابراهیم حسین‌نژاد\n\nنام و نام خانوادگی: ${fullName}\nسن: ${age}\nتخصص: ${specialty}`;
    window.location.href = `sms:+989115369335?body=${encodeURIComponent(message)}`;
  });
}