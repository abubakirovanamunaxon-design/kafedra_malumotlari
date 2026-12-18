
document.addEventListener("DOMContentLoaded", function () {
    const triggers = document.querySelectorAll(".detail-trigger");
    triggers.forEach(function (card) {
        card.addEventListener("click", function () {
            openModal({
                title: card.dataset.title || "",
                subtitle: card.dataset.subtitle || "",
                meta: card.dataset.meta || "",
                body: card.dataset.body || "",
                extra: card.dataset.extra || ""
            });
        });
    });

    const savedTheme = localStorage.getItem("aduTheme");
    if (savedTheme === "dark") {
        applyTheme("dark");
    } else {
        applyTheme("light");
    }
});

function openModal(data) {
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSubtitle").textContent = data.subtitle;
    document.getElementById("modalMeta").textContent = data.meta;
    document.getElementById("modalBody").textContent = data.body;
    document.getElementById("modalExtra").textContent = data.extra;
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

function sendMessage(event) {
    event.preventDefault();
    const status = document.getElementById("form-status");
    status.textContent = "Murojaatingiz qabul qilindi (namunaviy xabar).";
    event.target.reset();
}