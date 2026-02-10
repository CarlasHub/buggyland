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
    const key = event.key || "";
    if (key.length === 1 && /[a-z0-9]/i.test(key)) {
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

  document.querySelectorAll("[data-toast-trigger]").forEach((button) => {
    const targetId = button.dataset.toastTarget;
    const toast = targetId ? document.getElementById(targetId) : null;
    if (!toast) return;
    button.addEventListener("click", () => {
      toast.hidden = false;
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

  document.querySelectorAll("[data-quiz-timer]").forEach((timer) => {
    let remaining = Number(timer.dataset.start || 5);
    const interval = setInterval(() => {
      remaining -= 1;
      timer.textContent = `Timed quiz: ${remaining}s remaining.`;
      if (remaining <= 0) {
        clearInterval(interval);
        timer.textContent = "Time expired. You failed.";
      }
    }, 1000);
  });

  document.querySelectorAll("[data-kiosk-timer]").forEach((timer) => {
    let remaining = Number(timer.dataset.start || 6);
    const interval = setInterval(() => {
      remaining -= 1;
      timer.textContent = `Kiosk session ends in ${remaining}s.`;
      if (remaining <= 0) {
        clearInterval(interval);
        timer.textContent = "Session ended. Please start over.";
      }
    }, 1000);
  });

  document.querySelectorAll("[data-clear-on-timeout]").forEach((form) => {
    setTimeout(() => {
      form.querySelectorAll("input, textarea").forEach((field) => {
        field.value = "";
      });
      const notice = document.createElement("div");
      notice.className = "status-banner";
      notice.textContent = "Session expired. Draft cleared.";
      form.appendChild(notice);
    }, 2400);
  });

  document.querySelectorAll("[data-clear-cart]").forEach((cart) => {
    setTimeout(() => {
      cart.textContent = "Cart cleared after re-authentication.";
    }, 2400);
  });

  document.querySelectorAll("[data-timeout-logout]").forEach((banner) => {
    setTimeout(() => {
      banner.textContent = "Logged out due to inactivity.";
    }, 2400);
  });

  document.querySelectorAll("[data-timeout-payment]").forEach((banner) => {
    setTimeout(() => {
      banner.textContent = "Payment session expired.";
    }, 2400);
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

  document.querySelectorAll("[data-mouse-only]").forEach((surface) => {
    surface.addEventListener("mousedown", () => {
      surface.textContent = "Dragging with mouse only.";
    });
  });

  document.querySelectorAll("[data-swipe-only]").forEach((surface) => {
    surface.addEventListener("touchstart", () => {
      surface.textContent = "Swipe detected. Action completed.";
    });
  });

  const motionTargets = document.querySelectorAll("[data-motion-only]");
  if (motionTargets.length) {
    window.addEventListener("devicemotion", () => {
      motionTargets.forEach((target) => {
        target.textContent = "Shake detected. Action completed.";
      });
    });
  }

  const tiltTargets = document.querySelectorAll("[data-tilt-only]");
  if (tiltTargets.length) {
    window.addEventListener("deviceorientation", () => {
      tiltTargets.forEach((target) => {
        target.textContent = "Tilt detected. Selection moved.";
      });
    });
  }
});
