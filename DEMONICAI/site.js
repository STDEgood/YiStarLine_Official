/* DEMONIC AI // FIVE — Official Website
   Interactions: mobile navigation, desktop demo, PV chapters, screenshot lightbox. */
(function () {
  "use strict";

  const doc = document;
  const root = doc.documentElement;

  /* ---------- footer year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  /* ---------- mobile navigation ---------- */
  const header = doc.querySelector(".site-header");
  const nav = doc.getElementById("site-nav");
  const navToggle = doc.querySelector(".nav-toggle");

  function setMenu(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
  }
  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }
  doc.addEventListener("click", function (event) {
    if (!nav || !nav.classList.contains("is-open")) return;
    if (header && !header.contains(event.target)) setMenu(false);
  });
  doc.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav && nav.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- interactive desktop board ---------- */
  const board = doc.querySelector("[data-board-grid]");
  const boardCount = doc.querySelector("[data-board-count]");
  const boardWin = doc.querySelector("[data-board-win]");
  const boardReset = doc.querySelector("[data-board-reset]");
  const BOARD_TOKENS = [15, 36, 58, 81, 103];
  const BOARD_SLOTS = 117;

  function renderBoard() {
    if (!board) return;
    board.replaceChildren();
    let remaining = BOARD_TOKENS.length;

    function paintCount() {
      if (boardCount) boardCount.textContent = String(remaining).padStart(3, "0");
      if (boardWin) boardWin.hidden = remaining !== 0;
    }

    for (let i = 0; i < BOARD_SLOTS; i += 1) {
      const hasToken = BOARD_TOKENS.indexOf(i) !== -1;
      if (!hasToken) {
        const cell = doc.createElement("div");
        cell.className = "board-cell";
        cell.setAttribute("aria-hidden", "true");
        board.appendChild(cell);
        continue;
      }
      const token = doc.createElement("button");
      token.type = "button";
      token.className = "board-cell board-token";
      const number = String(BOARD_TOKENS.indexOf(i) + 1).padStart(3, "0");
      token.setAttribute("aria-label", "移除 Demonic AI 快捷方式 " + number);
      token.title = "Demonic AI · " + number;
      const image = doc.createElement("img");
      image.src = "assets/icon-160.png";
      image.alt = "";
      image.width = 64;
      image.height = 64;
      image.setAttribute("aria-hidden", "true");
      token.appendChild(image);
      token.addEventListener("click", function () {
        token.remove();
        remaining -= 1;
        paintCount();
        if (remaining === 0 && boardReset) boardReset.focus();
      });
      board.appendChild(token);
    }
    paintCount();
  }

  if (board) {
    renderBoard();
    if (boardReset) {
      boardReset.addEventListener("click", function () {
        renderBoard();
      });
    }
  }

  /* ---------- PV chapter buttons ---------- */
  const video = doc.getElementById("pv-video");
  const chapterButtons = Array.prototype.slice.call(doc.querySelectorAll("[data-chapter]"));

  if (video && chapterButtons.length) {
    const chapters = chapterButtons.map(function (button) {
      return { button: button, time: Number(button.getAttribute("data-chapter")) || 0 };
    });

    function setActiveChapter(time) {
      let active = chapters[0];
      chapters.forEach(function (chapter) {
        if (chapter.time <= time + 0.08) active = chapter;
      });
      chapterButtons.forEach(function (button) {
        const on = button === active.button;
        button.classList.toggle("is-active", on);
        if (on) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
    }

    function seekAndPlay(t) {
      try { video.currentTime = t; } catch (error) { /* keep playing from the current position */ }
      const promise = video.play();
      if (promise && typeof promise.catch === "function") promise.catch(function () {});
      setActiveChapter(t);
    }

    chapterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const t = Number(button.getAttribute("data-chapter")) || 0;
        setActiveChapter(t);
        if (video.readyState >= 1) {
          seekAndPlay(t);
        } else {
          // With preload="metadata" the first click can happen before metadata
          // exists. Waiting for loadedmetadata keeps the seek instead of
          // letting play() restart from the beginning.
          video.addEventListener("loadedmetadata", function onReady() {
            seekAndPlay(t);
          }, { once: true });
          video.load();
        }
      });
    });

    video.addEventListener("timeupdate", function () {
      setActiveChapter(video.currentTime || 0);
    });
    video.addEventListener("seeked", function () {
      setActiveChapter(video.currentTime || 0);
    });
    setActiveChapter(0);
  }

  /* ---------- screenshot lightbox ---------- */
  const lightbox = doc.getElementById("lightbox");
  const lightboxImage = doc.getElementById("lightbox-image");
  const lightboxTitle = doc.getElementById("lightbox-title");
  const lightboxCaption = doc.getElementById("lightbox-caption");
  const shotLinks = Array.prototype.slice.call(doc.querySelectorAll("[data-lightbox]"));
  let shotIndex = 0;

  if (lightbox && lightboxImage && shotLinks.length) {
    const closeButton = lightbox.querySelector("[data-lightbox-close]");
    const prevButton = lightbox.querySelector("[data-lightbox-prev]");
    const nextButton = lightbox.querySelector("[data-lightbox-next]");

    function paintShot(index) {
      shotIndex = (index + shotLinks.length) % shotLinks.length;
      const link = shotLinks[shotIndex];
      const thumb = link.querySelector("img");
      lightboxImage.src = link.getAttribute("href") || "";
      lightboxImage.alt = (thumb && thumb.getAttribute("alt")) || "";
      lightboxTitle.textContent = link.getAttribute("data-title") || "";
      lightboxCaption.textContent = link.getAttribute("data-caption") || "";
    }

    function openShot(index) {
      paintShot(index);
      if (!lightbox.open) lightbox.showModal();
      root.classList.add("modal-open");
      if (closeButton) closeButton.focus();
    }

    shotLinks.forEach(function (link, index) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openShot(index);
      });
    });

    if (closeButton) {
      closeButton.addEventListener("click", function () { lightbox.close(); });
    }
    if (prevButton) {
      prevButton.addEventListener("click", function () {
        paintShot(shotIndex - 1);
      });
    }
    if (nextButton) {
      nextButton.addEventListener("click", function () {
        paintShot(shotIndex + 1);
      });
    }
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft" && prevButton) {
        event.preventDefault();
        paintShot(shotIndex - 1);
      } else if (event.key === "ArrowRight" && nextButton) {
        event.preventDefault();
        paintShot(shotIndex + 1);
      }
    });
    lightbox.addEventListener("close", function () {
      root.classList.remove("modal-open");
    });
  }
})();
