let activeFacultyRole = "all";
let activeNewsTag = "all";

document.addEventListener("DOMContentLoaded", function () {
    const triggers = document.querySelectorAll(".detail-trigger");
    triggers.forEach(function (card) {
        card.addEventListener("click", function () {
            openModal({
                title: card.dataset.title || "",
                subtitle: card.dataset.subtitle || "",
                meta: card.dataset.meta || "",
                body: card.dataset.body || "",
                extra: card.dataset.extra || "",
                phone: card.dataset.phone || "",
                email: card.dataset.email || ""
            });
        });
    });

    const savedTheme = localStorage.getItem("aduTheme");
    if (savedTheme === "dark") {
        applyTheme("dark");
    } else {
        applyTheme("light");
    }

    initFacultyFilters();
    initNewsFilters();
    initCopyButtons();
});

function initFacultyFilters() {
    const searchInput = document.getElementById("facultySearch");
    const roleButtons = document.querySelectorAll("#facultyToolbar .filter-btn[data-role]");

    roleButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeFacultyRole = btn.dataset.role || "all";
            roleButtons.forEach(function (b) {
                b.classList.toggle("is-active", b === btn);
            });
            applyFacultyFilter();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", applyFacultyFilter);
    }
}

function applyFacultyFilter() {
    const searchInput = document.getElementById("facultySearch");
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const cards = document.querySelectorAll("#teachers .detail-trigger");

    cards.forEach(function (card) {
        const role = (card.dataset.role || "").toLowerCase();
        const text = (
            [
                card.dataset.title || "",
                card.dataset.subtitle || "",
                card.dataset.meta || "",
                card.dataset.phone || "",
                card.dataset.email || "",
                card.textContent || ""
            ].join(" ")
        ).toLowerCase();

        const matchesRole = activeFacultyRole === "all" || role === activeFacultyRole;
        const matchesQuery = !query || text.includes(query);
        card.style.display = matchesRole && matchesQuery ? "" : "none";
    });
}

function initNewsFilters() {
    const filterButtons = document.querySelectorAll("#newsFilters .filter-btn[data-news-filter]");
    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeNewsTag = btn.dataset.newsFilter || "all";
            filterButtons.forEach(function (b) {
                b.classList.toggle("is-active", b === btn);
            });
            applyNewsFilter();
        });
    });
}

function applyNewsFilter() {
    const cards = document.querySelectorAll("#news .news-card[data-news-tag]");
    cards.forEach(function (card) {
        const tag = card.dataset.newsTag || "";
        card.style.display = activeNewsTag === "all" || tag === activeNewsTag ? "" : "none";
    });
}

function openModal(data) {
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSubtitle").textContent = data.subtitle;
    document.getElementById("modalMeta").textContent = data.meta;
    document.getElementById("modalBody").textContent = data.body;
    document.getElementById("modalExtra").textContent = data.extra;

    const phoneBtn = document.getElementById("copyPhoneBtn");
    const emailBtn = document.getElementById("copyEmailBtn");
    const copyStatus = document.getElementById("copyStatus");

    if (phoneBtn) {
        phoneBtn.dataset.copy = data.phone || "";
        phoneBtn.style.display = data.phone ? "" : "none";
    }
    if (emailBtn) {
        emailBtn.dataset.copy = data.email || "";
        emailBtn.style.display = data.email ? "" : "none";
    }
    if (copyStatus) {
        copyStatus.textContent = "";
    }

    document.getElementById("infoModal").classList.add("active");
}

function closeModal() {
    document.getElementById("infoModal").classList.remove("active");
}

function closeModalOutside(event) {
    if (event.target.id === "infoModal") {
        closeModal();
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

function initCopyButtons() {
    const phoneBtn = document.getElementById("copyPhoneBtn");
    const emailBtn = document.getElementById("copyEmailBtn");
    const statusEl = document.getElementById("copyStatus");

    if (phoneBtn) {
        phoneBtn.addEventListener("click", function () {
            copyToClipboard(phoneBtn.dataset.copy || "", statusEl);
        });
    }
    if (emailBtn) {
        emailBtn.addEventListener("click", function () {
            copyToClipboard(emailBtn.dataset.copy || "", statusEl);
        });
    }
}

async function copyToClipboard(value, statusEl) {
    if (!value || !statusEl) return;
    try {
        await navigator.clipboard.writeText(value);
        statusEl.textContent = "Nusxalandi: " + value;
    } catch (err) {
        statusEl.textContent = "Nusxalab oling: " + value;
    }
}

function applyTheme(mode) {
    const body = document.body;
    const btn = document.getElementById("themeToggle");
    if (mode === "dark") {
        body.classList.remove("theme-light");
        body.classList.add("theme-dark");
        if (btn) btn.textContent = "☀️ Kunduzgi rejim";
        localStorage.setItem("aduTheme", "dark");
    } else {
        body.classList.remove("theme-dark");
        body.classList.add("theme-light");
        if (btn) btn.textContent = "🌙 Tungi rejim";
        localStorage.setItem("aduTheme", "light");
    }
}

function toggleTheme() {
    const isDark = document.body.classList.contains("theme-dark");
    applyTheme(isDark ? "light" : "dark");
}

async function sendMessage(event) {
    event.preventDefault();
    const form = event.target;
    const status = document.getElementById("form-status");
    const ENDPOINT_URL = ""; // Masalan: "https://formspree.io/f/xxxxxx"

    if (!ENDPOINT_URL) {
        status.textContent =
            "Murojaatingiz qabul qilindi (namunaviy xabar). Rasmiy aloqa uchun iqboljon_ovxunov@adu.uz ga yozing.";
        form.reset();
        return;
    }

    status.textContent = "Yuborilmoqda...";
    try {
        const res = await fetch(ENDPOINT_URL, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("Network error");
        status.textContent = "Xabaringiz muvaffaqiyatli yuborildi.";
        form.reset();
    } catch (err) {
        status.textContent = "Yuborishda xatolik yuz berdi. Keyinroq urinib ko‘ring.";
    }
}
