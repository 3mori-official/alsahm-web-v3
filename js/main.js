/* ==========================================================================
   السهم سوفت — تفاعل الواجهة
   الميجا منيو (هوفر + كيبورد + إسكيب)، الدرج على الموبايل، الأكورديون،
   نموذج التواصل على واتساب، والفيديو. من غير أي مكتبات خارجية.
   ========================================================================== */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var WA_NUMBER = "966554635042";
  var mq = window.matchMedia("(min-width: 1025px)");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     1) ظل الهيدر عند التمرير
     ---------------------------------------------------------------------- */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 4) header.setAttribute("data-scrolled", "true");
    else header.removeAttribute("data-scrolled", "true");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------------------
     2) الشريط العلوي — يُقفل ويتفضل مقفول في نفس الجلسة
     ---------------------------------------------------------------------- */
  var topBar = document.getElementById("topBar");
  var topBarClose = document.getElementById("topBarClose");
  try {
    if (topBar && sessionStorage.getItem("alsahm-topbar") === "closed") topBar.hidden = true;
  } catch (e) {}
  if (topBar && topBarClose) {
    topBarClose.addEventListener("click", function () {
      topBar.hidden = true;
      try { sessionStorage.setItem("alsahm-topbar", "closed"); } catch (e) {}
    });
  }

  /* ----------------------------------------------------------------------
     3) الميجا منيو
     ---------------------------------------------------------------------- */
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-menu-trigger]"));
  var panels = {};
  var openKey = null;
  var closeTimer = null;

  triggers.forEach(function (t) {
    var key = t.getAttribute("data-menu-trigger");
    var p = document.querySelector('[data-menu-panel="' + key + '"]');
    if (p) panels[key] = p;
  });

  function setState(key, open) {
    var t = document.querySelector('[data-menu-trigger="' + key + '"]');
    var p = panels[key];
    if (t) t.setAttribute("aria-expanded", open ? "true" : "false");
    if (p) {
      p.setAttribute("data-open", open ? "true" : "false");
      p.setAttribute("aria-hidden", open ? "false" : "true");
    }
  }

  function closeAll(except) {
    Object.keys(panels).forEach(function (k) {
      if (k === except) return;
      setState(k, false);
    });
    if (!except) openKey = null;
  }

  function openMenu(key) {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    if (openKey === key) return;
    closeAll(key);
    openKey = key;
    setState(key, true);
    document.dispatchEvent(new CustomEvent("alsahm:menu", { detail: { open: true } }));
  }

  function closeMenu() {
    if (!openKey) return;
    setState(openKey, false);
    openKey = null;
    document.dispatchEvent(new CustomEvent("alsahm:menu", { detail: { open: false } }));
  }

  function scheduleClose() {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(function () { closeAll(); }, 120);
  }

  triggers.forEach(function (t) {
    var key = t.getAttribute("data-menu-trigger");
    if (!panels[key]) return;
    var item = t.closest(".nav-item") || t;

    t.addEventListener("click", function (e) {
      e.preventDefault();
      if (t.getAttribute("aria-expanded") === "true" && openKey === key) closeAll();
      else openMenu(key);
    });

    item.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "touch") return;
      if (mq.matches) openMenu(key);
    });
    item.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "touch") return;
      scheduleClose();
    });

    item.addEventListener("focusin", function () {
      if (mq.matches) openMenu(key);
    });
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) scheduleClose();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (openKey) {
      var t = document.querySelector('[data-menu-trigger="' + openKey + '"]');
      closeAll();
      if (t) t.focus();
    }
    closeMobile();
    closeChatTeaser();
  });

  document.addEventListener("click", function (e) {
    if (!openKey) return;
    if (e.target.closest("[data-menu-trigger]") || e.target.closest(".mega")) return;
    closeAll();
  });

  mq.addEventListener("change", function () {
    closeAll();
    if (mq.matches) closeMobile();
  });

  /* ----------------------------------------------------------------------
     4) درج الموبايل
     ---------------------------------------------------------------------- */
  var mnav = document.getElementById("mobileNav");
  var scrim = document.getElementById("mobileScrim");
  var openBtn = document.getElementById("menuOpen");
  var closeBtn = document.getElementById("menuClose");
  var lastFocus = null;

  function openMobile() {
    if (!mnav) return;
    lastFocus = document.activeElement;
    mnav.setAttribute("data-open", "true");
    mnav.setAttribute("aria-hidden", "false");
    if (scrim) scrim.setAttribute("data-open", "true");
    document.documentElement.style.overflow = "hidden";
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    if (closeBtn) closeBtn.focus();
  }

  function closeMobile() {
    if (!mnav || mnav.getAttribute("data-open") !== "true") return;
    mnav.setAttribute("data-open", "false");
    mnav.setAttribute("aria-hidden", "true");
    if (scrim) scrim.setAttribute("data-open", "false");
    document.documentElement.style.overflow = "";
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openMobile);
  if (closeBtn) closeBtn.addEventListener("click", closeMobile);
  if (scrim) scrim.addEventListener("click", closeMobile);

  Array.prototype.forEach.call(document.querySelectorAll("[data-acc]"), function (btn) {
    var target = document.getElementById(btn.getAttribute("aria-controls"));
    if (!target) return;
    btn.addEventListener("click", function () {
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      target.style.display = isOpen ? "none" : "block";
    });
  });

  /* ----------------------------------------------------------------------
     5) أكورديون الأسئلة الشائعة
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll(".acc-trigger"), function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".acc-item");
      if (!item) return;
      var isOpen = item.getAttribute("data-open") === "true";
      var group = item.parentElement;
      if (group) {
        Array.prototype.forEach.call(group.children, function (sib) {
          if (sib !== item && sib.classList && sib.classList.contains("acc-item")) {
            sib.setAttribute("data-open", "false");
            var b = sib.querySelector(".acc-trigger");
            if (b) b.setAttribute("aria-expanded", "false");
          }
        });
      }
      item.setAttribute("data-open", isOpen ? "false" : "true");
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  });

  /* ----------------------------------------------------------------------
     6) فوتر الموبايل — الأعمدة تفتح وتقفل
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll(".footer-col"), function (col) {
    var head = col.querySelector("h5");
    if (!head) return;
    head.setAttribute("role", "button");
    head.setAttribute("tabindex", "0");
    head.setAttribute("aria-expanded", "false");
    function toggle() {
      if (window.innerWidth > 768) return;
      var open = col.getAttribute("data-open") === "true";
      col.setAttribute("data-open", open ? "false" : "true");
      head.setAttribute("aria-expanded", open ? "false" : "true");
    }
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });

  /* ----------------------------------------------------------------------
     7) الظهور التدريجي عند التمرير
     ---------------------------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ----------------------------------------------------------------------
     8) نموذج التواصل — يجهّز رسالة واتساب
     ---------------------------------------------------------------------- */
  var form = document.getElementById("contactForm");
  if (form) {
    var status = document.getElementById("formStatus");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      function get(id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      }
      var name = get("full-name");
      var phone = get("phone");
      var email = get("email");
      var company = get("company");
      var pkg = get("package");
      var details = get("details");
      var agree = document.getElementById("privacy");

      var problems = [];
      if (name.length < 2) problems.push("الاسم الكامل");
      if (!/^(\+?966|0)?5\d{8}$/.test(phone.replace(/[\s-]/g, ""))) problems.push("رقم جوال سعودي صحيح");
      if (!details) problems.push("تفاصيل الطلب");
      if (agree && !agree.checked) problems.push("الموافقة على سياسة الخصوصية");

      if (problems.length) {
        if (status) {
          status.textContent = "محتاج ناقص: " + problems.join("، ");
          status.className = "mt-3 text-sm font-bold text-red-600";
        }
        return;
      }

      var lines = ["طلب من موقع السهم سوفت", "الاسم: " + name, "الجوال: " + phone];
      if (email) lines.push("البريد: " + email);
      if (company) lines.push("النشاط: " + company);
      if (pkg) lines.push("الباقة المهتم بها: " + pkg);
      lines.push("التفاصيل: " + details);

      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      if (status) {
        status.textContent = "بنجهّز رسالتك على واتساب… لو ما فتحتش، اضغط زر واتساب تحت.";
        status.className = "mt-3 text-sm font-bold text-brand";
      }
      window.open(url, "_blank", "noopener");
    });
  }

  /* ----------------------------------------------------------------------
     9) الفيديو التعريفي
     ---------------------------------------------------------------------- */
  var videoBox = document.getElementById("videoBox");
  var videoPlay = document.getElementById("videoPlay");
  if (videoBox && videoPlay) {
    videoPlay.addEventListener("click", function () {
      var id = videoBox.getAttribute("data-video-id");
      if (!id) return;
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      iframe.title = "السهم سوفت — مين إحنا باختصار؟";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.className = "absolute inset-0 h-full w-full";
      iframe.setAttribute("frameborder", "0");
      videoBox.innerHTML = "";
      videoBox.appendChild(iframe);
    });
  }

  /* ----------------------------------------------------------------------
     10) اختيار الباقة من رابط الصفحة (contact.html?package=pos)
     ---------------------------------------------------------------------- */
  var pkgSelect = document.getElementById("package");
  if (pkgSelect && window.location.search) {
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("package");
    var map = {
      pos: "باقة المبيعات ونقاط البيع",
      inventory: "باقة المبيعات والمخزون",
      erp: "الباقة الشاملة",
      custom: "حلول مخصصة",
      hardware: "أخرى",
      partner: "أخرى"
    };
    if (wanted && map[wanted]) {
      Array.prototype.forEach.call(pkgSelect.options, function (opt) {
        if (opt.value === map[wanted]) pkgSelect.value = opt.value;
      });
      if (wanted === "hardware" || wanted === "partner") {
        var d = document.getElementById("details");
        if (d && !d.value) d.value = wanted === "hardware"
          ? "محتاج عرض سعر للأجهزة والملحقات."
          : "محتاج تفاصيل برنامج الشركاء للمحاسبين.";
      }
    }
  }

  /* ----------------------------------------------------------------------
     11) سنة الحقوق
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ----------------------------------------------------------------------
     12) الشات — إغلاق التيزر من هنا (منطق المحادثة في chat.js)
     ---------------------------------------------------------------------- */
  var teaser = document.getElementById("chatTeaser");
  function closeChatTeaser() {
    if (!teaser) return;
    teaser.setAttribute("data-show", "false");
    var widget = document.getElementById("chatWidget");
    if (widget) widget.setAttribute("data-seen", "true");
    try { sessionStorage.setItem("alsahm-chat-teaser", "dismissed"); } catch (e) {}
  }
  window.alsahmCloseChatTeaser = closeChatTeaser;
})();

/* ----------------------------------------------------------------------
   13) فيديو سكشن المحاسبة: تشغيل عند الظهور + أزرار تشغيل وصوت
   ---------------------------------------------------------------------- */
(function () {
  var v = document.getElementById("promoVideo");
  if (!v) return;
  var playBtn = document.getElementById("promoPlay");
  var muteBtn = document.getElementById("promoMute");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var userPaused = false;

  function syncPlay() {
    if (playBtn) playBtn.setAttribute("data-state", v.paused ? "paused" : "playing");
  }
  function syncMute() {
    if (muteBtn) muteBtn.setAttribute("data-state", v.muted ? "muted" : "unmuted");
  }

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (v.paused) {
        userPaused = false;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else {
        userPaused = true;
        v.pause();
      }
      syncPlay();
    });
  }
  if (muteBtn) {
    muteBtn.addEventListener("click", function () {
      v.muted = !v.muted;
      if (!v.muted && v.paused) {
        var pr2 = v.play();
        if (pr2 && pr2.catch) pr2.catch(function () {});
      }
      syncMute();
    });
  }
  v.addEventListener("play", syncPlay);
  v.addEventListener("pause", syncPlay);

  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (v.paused && !userPaused) {
            var pr3 = v.play();
            if (pr3 && pr3.catch) pr3.catch(function () {});
          }
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.5 });
    io.observe(v);
  }

  syncPlay();
  syncMute();
})();
