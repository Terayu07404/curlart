/* ==========================================================================
   捲髮小姐的藝術留學診療室 (curlart_xyz) — Interactive Behaviors
   ========================================================================== */

(function () {
  "use strict";

  // 1. Header Scroll State
  const header = document.getElementById("siteHeader");
  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  // 2. Mobile Navigation Drawer
  const navToggle = document.querySelector(".nav-toggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (navToggle && mobileDrawer) {
    const closeDrawer = () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeDrawer();
      } else {
        navToggle.setAttribute("aria-expanded", "true");
        mobileDrawer.classList.add("is-open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  // 3. Scroll Reveal Observer (also marks elements above/inside viewport on jump-scrolls)
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length > 0) {
    const revealVisibleOrPassed = () => {
      const triggerY = window.innerHeight * 1.06;
      reveals.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            el.classList.add("is-visible");
          }
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
      window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
      window.addEventListener("resize", revealVisibleOrPassed, { passive: true });
      revealVisibleOrPassed();
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 4. Interactive Bookshelf Spine Caption (Landing Page)
  const shelfCaptionText = document.getElementById("shelfCaptionText");
  const shelfCaptionDot = document.getElementById("shelfCaptionDot");
  const shelfCaption = document.getElementById("shelfCaption");
  const spines = document.querySelectorAll(".shelf-row .spine");

  if (shelfCaptionText && shelfCaptionDot && spines.length > 0) {
    const defaultText = shelfCaptionText.textContent;
    const defaultColor = "#D64C75";

    const setCaption = (text, color) => {
      shelfCaptionText.textContent = text;
      shelfCaptionDot.style.backgroundColor = color;
      if (shelfCaption) shelfCaption.style.borderColor = color;
    };

    const resetCaption = () => {
      shelfCaptionText.textContent = defaultText;
      shelfCaptionDot.style.backgroundColor = defaultColor;
      if (shelfCaption) shelfCaption.style.borderColor = "";
    };

    spines.forEach((spine) => {
      const caption = spine.dataset.caption;
      const dot = spine.dataset.dot || defaultColor;
      if (!caption) return;

      spine.addEventListener("mouseenter", () => setCaption(caption, dot));
      spine.addEventListener("focus", () => setCaption(caption, dot));
      spine.addEventListener("mouseleave", resetCaption);
      spine.addEventListener("blur", resetCaption);
    });
  }

  // 5. Scroll-Spy Helper for Tabs / Chapters
  function setupScrollSpy(navLinks, sectionSelector, rootMargin) {
    if (navLinks.length === 0 || !("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll(sectionSelector);
    if (sections.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const active = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", active);
            });
          }
        });
      },
      { rootMargin: rootMargin || "-25% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  setupScrollSpy(
    document.querySelectorAll(".service-tab"),
    ".service-block[id]",
    "-22% 0px -62% 0px"
  );
  setupScrollSpy(
    document.querySelectorAll(".story-nav__link"),
    ".chapter-card[id]",
    "-22% 0px -62% 0px"
  );

  // 6. Service B: Portfolio Layout Fee Estimator
  const worksInput = document.getElementById("worksCount");
  const extraRevInput = document.getElementById("extraRevisions");
  const worksLabel = document.getElementById("worksCountLabel");
  const extraRevLabel = document.getElementById("extraRevisionsLabel");
  const totalEl = document.getElementById("estimatorTotal");
  const metaEl = document.getElementById("estimatorMeta");

  if (worksInput && extraRevInput && totalEl) {
    const updateEstimate = () => {
      const works = parseInt(worksInput.value, 10) || 5;
      const extraRevs = parseInt(extraRevInput.value, 10) || 0;
      const extraWorks = Math.max(0, works - 5);
      const total = 6000 + extraWorks * 800 + extraRevs * 800;
      const maxImages = works * 4;

      if (worksLabel) {
        worksLabel.textContent =
          extraWorks === 0 ? `${works} 件（基本方案）` : `${works} 件（+${extraWorks} 件）`;
      }
      if (extraRevLabel) {
        extraRevLabel.textContent = `${extraRevs} 次`;
      }
      totalEl.textContent = `NT$${total.toLocaleString("en-US")}`;
      if (metaEl) {
        const parts = ["基本方案 NT$6,000"];
        if (extraWorks > 0) parts.push(`加購作品 NT$${(extraWorks * 800).toLocaleString("en-US")}`);
        if (extraRevs > 0) parts.push(`額外修改 NT$${(extraRevs * 800).toLocaleString("en-US")}`);
        metaEl.textContent = `圖片上限參考：最多 ${maxImages} 張圖片｜${parts.join(" + ")}`;
      }
    };

    worksInput.addEventListener("input", updateEstimate);
    extraRevInput.addEventListener("input", updateEstimate);
    updateEstimate();
  }

  // 7. Service D: 2-Week / 4-Week Plan Toggle
  const planButtons = document.querySelectorAll(".plan-toggle button");
  const sidePrice = document.getElementById("interviewSidePrice");
  const sideNote = document.getElementById("interviewSideNote");
  const planTitle = document.getElementById("interviewPlanTitle");
  const planDetail = document.getElementById("interviewPlanDetail");

  if (planButtons.length > 0 && planTitle && planDetail) {
    planButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const plan = btn.dataset.plan;
        planButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-selected", String(isCurrent));
        });

        if (plan === "4w") {
          if (sidePrice) sidePrice.textContent = "NT$12,960";
          if (sideNote) sideNote.textContent = "四週 8 次・共 12 小時（9 折優惠）";
          planTitle.textContent = "課程費用：NT$12,960（預約四週享 9 折）";
          planDetail.textContent = "原價 NT$14,400，共 12 小時，折合 NT$1,080 / 小時（可全英文進行）";
        } else {
          if (sidePrice) sidePrice.textContent = "NT$7,200";
          if (sideNote) sideNote.textContent = "兩週 4 次・共 6 小時（可全英文）";
          planTitle.textContent = "課程費用：NT$7,200（如預約四週打 9 折）";
          planDetail.textContent = "共 6 小時，折合 NT$1,200 / 小時";
        }
      });
    });
  }

  // 8. Clipboard Copy Utility (works on https and file://)
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(textarea);
      }
    });
  }

  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    const originalLabel = btn.textContent;
    btn.addEventListener("click", () => {
      const value = btn.dataset.copy;
      copyText(value).then(() => {
        btn.textContent = "已複製 ✓";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = originalLabel;
          btn.classList.remove("is-copied");
        }, 1800);
      });
    });
  });

  // 9. Contact Page DM Message Helper
  const dmService = document.getElementById("dmService");
  const dmStage = document.getElementById("dmStage");
  const dmExtra = document.getElementById("dmExtra");
  const dmPreview = document.getElementById("dmPreviewText");
  const copyDmBtn = document.getElementById("copyDmBtn");

  if (dmService && dmStage && dmExtra && dmPreview) {
    const updatePreview = () => {
      const extraLine = dmExtra.value.trim();
      const lines = [
        "嗨！捲髮小姐你好，",
        `我想詢問「${dmService.value}」。`,
        `我目前的階段是：${dmStage.value}。`,
      ];
      if (extraLine) {
        lines.push(`補充說明：${extraLine}`);
      }
      lines.push("想請問接下來的預約或討論方式，謝謝！");
      dmPreview.textContent = lines.join("\n");
    };

    dmService.addEventListener("change", updatePreview);
    dmStage.addEventListener("change", updatePreview);
    dmExtra.addEventListener("input", updatePreview);
    updatePreview();

    if (copyDmBtn) {
      const orig = copyDmBtn.textContent;
      copyDmBtn.addEventListener("click", () => {
        copyText(dmPreview.textContent).then(() => {
          copyDmBtn.textContent = "已複製私訊範本 ✓";
          setTimeout(() => {
            copyDmBtn.textContent = orig;
          }, 2000);
        });
      });
    }
  }
})();
