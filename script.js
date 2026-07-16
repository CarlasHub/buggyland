const THEME_STORAGE_KEY = "buggyland-theme";

const getStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // Ignore storage failures and keep the in-memory theme.
  }
};

const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

const syncThemeControls = (theme) => {
  const nextAction = theme === "dark" ? "light" : "dark";

  document.querySelectorAll("[data-theme-toggle]").forEach((toggle) => {
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    toggle.setAttribute("aria-label", `Switch to ${nextAction} mode`);

    const label = toggle.querySelector("[data-theme-label]");
    if (label) {
      label.textContent = theme === "dark" ? "Dark mode" : "Light mode";
    }

    const hint = toggle.querySelector("[data-theme-hint]");
    if (hint) {
      hint.textContent = `Switch to ${nextAction} mode`;
    }
  });
};

const applyTheme = (theme) => {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.style.colorScheme = nextTheme;
  if (document.body) {
    document.body.dataset.theme = nextTheme;
  }
  syncThemeControls(nextTheme);
  return nextTheme;
};

applyTheme(getStoredTheme() || getTheme());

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
  syncThemeControls(getTheme());

  document.querySelectorAll("[data-theme-toggle]").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const nextTheme = getTheme() === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  });

  const syncSpecialTab = () => {
    document.body.classList.toggle("show-special", window.location.hash === "#special");
  };
  syncSpecialTab();
  window.addEventListener("hashchange", syncSpecialTab);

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

  document.querySelectorAll("[data-special-form]").forEach((form) => {
    const button = form.querySelector("button");
    const errors = form.querySelector(".form-errors");
    if (!button || !errors) return;
    button.addEventListener("click", () => {
      errors.textContent = "Please fill out the required fields.";
    });
  });

  document.querySelectorAll("[data-fake-tabs]").forEach((tabs) => {
    const panels = tabs.parentElement?.querySelectorAll(".panel");
    tabs.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        tabs.querySelectorAll(".tab").forEach((el) => el.classList.remove("is-active"));
        tab.classList.add("is-active");
        panels?.forEach((panel) => {
          panel.classList.toggle("is-active", panel.dataset.panel === target);
        });
      });
    });
  });

  document.querySelectorAll("[data-fake-slider]").forEach((slider) => {
    const thumb = slider.querySelector(".fake-thumb");
    if (!thumb) return;
    let dragging = false;
    const moveThumb = (clientX) => {
      const rect = slider.getBoundingClientRect();
      const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
      thumb.style.left = `${(x / rect.width) * 100}%`;
    };
    thumb.addEventListener("mousedown", (event) => {
      dragging = true;
      thumb.style.cursor = "grabbing";
      moveThumb(event.clientX);
    });
    window.addEventListener("mousemove", (event) => {
      if (!dragging) return;
      moveThumb(event.clientX);
    });
    window.addEventListener("mouseup", () => {
      dragging = false;
      thumb.style.cursor = "grab";
    });
  });

  document.querySelectorAll("[data-combobox]").forEach((combo) => {
    const trigger = combo.querySelector(".combo-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      combo.classList.toggle("open");
    });
    combo.querySelectorAll(".combo-option").forEach((option) => {
      option.addEventListener("click", () => {
        trigger.textContent = option.textContent || "Selected";
        combo.classList.remove("open");
      });
    });
  });

  document.querySelectorAll("[data-datepicker]").forEach((picker) => {
    const input = picker.querySelector("input");
    picker.querySelectorAll(".date-cell").forEach((cell) => {
      cell.addEventListener("click", () => {
        if (input) {
          input.value = `2026-02-${cell.textContent}`;
        }
      });
    });
  });

  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    const wrapper = button.parentElement?.querySelector("[data-modal]");
    if (!wrapper) return;
    button.addEventListener("click", () => {
      wrapper.hidden = false;
    });
    wrapper.querySelectorAll("[data-close-modal]").forEach((closeBtn) => {
      closeBtn.addEventListener("click", () => {
        wrapper.hidden = true;
      });
    });
  });

  document.querySelectorAll("[data-toast-btn]").forEach((button) => {
    const toast = button.parentElement?.querySelector("[data-toast]");
    if (!toast) return;
    button.addEventListener("click", () => {
      toast.hidden = false;
      setTimeout(() => {
        toast.hidden = true;
      }, 1800);
    });
  });

  document.querySelectorAll("[data-drag-list]").forEach((list) => {
    let dragged = null;
    list.querySelectorAll(".drag-item").forEach((item) => {
      item.addEventListener("dragstart", () => {
        dragged = item;
        item.classList.add("is-dragging");
      });
      item.addEventListener("dragend", () => {
        item.classList.remove("is-dragging");
        dragged = null;
      });
      item.addEventListener("dragover", (event) => {
        event.preventDefault();
      });
      item.addEventListener("drop", () => {
        if (!dragged || dragged === item) return;
        list.insertBefore(dragged, item);
      });
    });
  });

  document.querySelectorAll("[data-infinite]").forEach((list) => {
    let count = list.querySelectorAll(".list-item").length;
    list.addEventListener("scroll", () => {
      if (list.scrollTop + list.clientHeight < list.scrollHeight - 6) return;
      for (let i = 0; i < 3; i += 1) {
        count += 1;
        const item = document.createElement("div");
        item.className = "list-item";
        item.textContent = `Item ${count}`;
        list.appendChild(item);
      }
    });
  });

  document.querySelectorAll("[data-fake-toggle]").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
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
