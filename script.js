const levels = document.body.dataset.levels
  ? document.body.dataset.levels.split(",").map((level) => level.trim())
  : [];

const bugs = (window.BUGS || []).filter((bug) => levels.includes(bug.level));
const container = document.getElementById("bug-grid");

const renderCard = (bug) => {
  const principleClass = `pour-${String(bug.principle || "").toLowerCase()}`;
  const issues = (bug.issues || []).map((issue, index) => {
    return `
      <div class="bug">
        <div class="bug-title">Issue ${index + 1}</div>
        <div class="bug-desc">${issue.text}</div>
        <div class="demo">${issue.demo || ""}</div>
      </div>
    `;
  }).join("");

  return `
    <section class="card" data-sc="${bug.id}">
      <div class="card-head">
        <div>
          <h3>${bug.id} ${bug.title}</h3>
          <div class="meta">
            <span class="pill ${principleClass}">${bug.principle}</span>
            <span class="pill">Level ${bug.level}</span>
          </div>
        </div>
        <div class="sc-tag">${bug.id}</div>
      </div>
      ${issues}
    </section>
  `;
};

if (container) {
  let html = "";
  let currentGroup = "";
  bugs.forEach((bug) => {
    if (bug.principle !== currentGroup) {
      if (currentGroup) {
        html += "</div>";
      }
      currentGroup = bug.principle;
      const groupId = currentGroup.toLowerCase();
      html += `<div class=\"group\" id=\"${groupId}\"><div class=\"group-title\">${currentGroup}</div>`;
    }
    html += renderCard(bug);
  });
  if (currentGroup) {
    html += "</div>";
  }
  container.innerHTML = html;
}

const countTargets = document.querySelectorAll("[data-count-level]");
countTargets.forEach((target) => {
  const level = target.getAttribute("data-count-level");
  const count = bugs.filter((bug) => bug.level === level).length;
  target.textContent = count;
});

const totalTargets = document.querySelectorAll("[data-count-total]");
totalTargets.forEach((target) => {
  target.textContent = bugs.length;
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-trap]").forEach((trap) => {
    trap.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
      }
    });
  });

  document.querySelectorAll("[data-redirect]").forEach((el) => {
    el.addEventListener("focus", () => {
      window.location.href = el.dataset.redirect;
    });
  });

  document.querySelectorAll("form[data-autosubmit]").forEach((form) => {
    const field = form.querySelector("[data-autosubmit-input]");
    if (!field) return;
    field.addEventListener("input", () => {
      form.submit();
    });
  });

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    let index = 0;
    setInterval(() => {
      index = (index + 1) % carousel.children.length;
      carousel.style.transform = `translateX(${-index * 100}%)`;
    }, 1800);
  });

  const shortcutPanels = Array.from(document.querySelectorAll("[data-shortcut-panel]"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "s") {
      shortcutPanels.forEach((panel) => {
        panel.textContent = "Shortcut activated without a modifier key.";
      });
    }
  });

  document.querySelectorAll("[data-danger]").forEach((button) => {
    button.addEventListener("mousedown", () => {
      alert("Account deleted immediately.");
    });
  });

  document.querySelectorAll("[data-status-trigger]").forEach((button) => {
    const targetId = button.dataset.statusTarget;
    const status = targetId ? document.getElementById(targetId) : null;
    if (!status) return;
    button.addEventListener("click", () => {
      status.textContent = "Status changed but not announced to assistive tech.";
    });
  });

  document.querySelectorAll("[data-countdown]").forEach((countdown) => {
    let remaining = Number(countdown.dataset.start || 10);
    countdown.textContent = `Session expires in ${remaining}s.`;
    setInterval(() => {
      remaining -= 1;
      countdown.textContent = `Session expires in ${remaining}s.`;
    }, 1000);
  });

  document.querySelectorAll("[data-interrupt]").forEach((interrupt) => {
    setTimeout(() => {
      interrupt.textContent = "System alert interrupted you.";
      interrupt.style.background = "#2a1020";
    }, 2200);
  });

  document.querySelectorAll("[data-change-request]").forEach((select) => {
    select.addEventListener("change", () => {
      window.location.href = "index.html";
    });
  });
});
