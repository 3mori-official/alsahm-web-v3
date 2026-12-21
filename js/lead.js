/* ==========================================================================
   السهم سوفت — مسار الطلب بلا فقدان (js/lead.js)
   النموذج لا يرسل إلى خادم. يجهّز رسالة واتساب كاملة ورسالة بريد بنفس النص،
   ويعرض تفاصيل الطلب في حالة تأكيد تبقى بعد إغلاق النافذة أو تحديث الصفحة.
   من غير أي مكتبة خارجية.
   ========================================================================== */
(function () {
  "use strict";

  var WA_NUMBER = "966554635042";
  var MAIL = "info@alsahmsoft.com";
  var KEY = "alsahm-lead";
  var LABEL = "طلب من موقع السهم سوفت";

  var form = document.querySelector("[data-lead-form]");
  if (!form) return;

  var status = document.getElementById("leadStatus");
  var confirmBox = document.getElementById("leadConfirm");
  var summary = document.getElementById("leadSummary");
  var waLink = document.getElementById("leadWa");
  var mailLink = document.getElementById("leadMail");
  var copyBtn = document.getElementById("leadCopy");
  var resetBtn = document.getElementById("leadReset");
  var copyStatus = document.getElementById("leadCopyStatus");

  function val(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || "").trim() : "";
  }

  function setStatus(text, kind) {
    if (!status) return;
    status.textContent = text || "";
    status.className = "pg-form__status full" + (kind ? " pg-form__status--" + kind : "");
  }

  function lines(data) {
    var out = [LABEL, "الاسم: " + data.name, "الجوال: " + data.phone];
    if (data.business) out.push("النشاط: " + data.business);
    if (data.sector) out.push("القطاع: " + data.sector);
    out.push("نوع الطلب: " + data.type);
    if (data.note) out.push("تفاصيل: " + data.note);
    out.push("المصدر: " + (location.pathname.split("/").pop() || "index.html"));
    return out;
  }

  function message(data) {
    return lines(data).join("\n");
  }

  function waUrl(data) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message(data));
  }

  function mailUrl(data) {
    var subject = LABEL + " — " + data.type;
    return "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(message(data));
  }

  function rows(data) {
    var pairs = [
      ["الاسم", data.name],
      ["الجوال", data.phone],
      ["النشاط", data.business],
      ["القطاع", data.sector],
      ["نوع الطلب", data.type],
      ["تفاصيل", data.note]
    ];
    var html = "";
    for (var i = 0; i < pairs.length; i++) {
      if (!pairs[i][1]) continue;
      html += "<dt>" + esc(pairs[i][0]) + "</dt><dd>" + esc(pairs[i][1]) + "</dd>";
    }
    return html;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function show(data) {
    if (!confirmBox || !summary) return;
    summary.innerHTML = rows(data);
    if (waLink) waLink.setAttribute("href", waUrl(data));
    if (mailLink) mailLink.setAttribute("href", mailUrl(data));
    confirmBox.hidden = false;
    confirmBox.classList.remove("hidden");
    try { sessionStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }

  function restore() {
    var raw = null;
    try { raw = sessionStorage.getItem(KEY); } catch (e) {}
    if (!raw) return;
    var data;
    try { data = JSON.parse(raw); } catch (e) { return; }
    if (!data || !data.name) return;
    show(data);
    if (status) setStatus("لديك طلب جاهز من هذه الجلسة، وتفاصيله بالأسفل.", "ok");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var data = {
      name: val("lead-name"),
      phone: val("lead-phone"),
      business: val("lead-business"),
      sector: val("lead-sector"),
      type: val("lead-type"),
      note: val("lead-note")
    };
    var agree = document.getElementById("lead-agree");
    var problems = [];

    if (data.name.length < 2) problems.push("الاسم");
    if (!/^(\+?966|0)?5\d{8}$/.test(data.phone.replace(/[\s-]/g, ""))) problems.push("رقم جوال سعودي صحيح");
    if (!data.type) problems.push("نوع الطلب");
    if (agree && !agree.checked) problems.push("الموافقة على سياسة الخصوصية");

    if (problems.length) {
      setStatus("ناقص: " + problems.join("، "), "err");
      return;
    }

    show(data);
    setStatus("جهّزنا رسالتك. افتح واتساب من الزر أدناه، وستجد النص كاملًا.", "ok");

    var url = waUrl(data);
    var win = null;
    try { win = window.open(url, "_blank", "noopener"); } catch (err) { win = null; }
    if (!win && confirmBox) {
      confirmBox.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var data;
      try { data = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { data = null; }
      if (!data) return;
      var text = message(data);
      function done(ok) {
        if (copyStatus) copyStatus.textContent = ok ? "نُسخت الرسالة. يمكنك لصقها في أي تطبيق." : "لم يتم النسخ تلقائيًا. حدّد النص يدويًا من القائمة أعلاه.";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      if (confirmBox) { confirmBox.hidden = true; confirmBox.classList.add("hidden"); }
      if (copyStatus) copyStatus.textContent = "";
      setStatus("", "");
      var first = document.getElementById("lead-name");
      if (first) first.focus();
    });
  }

  restore();
})();
