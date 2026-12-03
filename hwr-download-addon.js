/* Handwriting Workbook Studio Pro — one-click Download PDF add-on.
   Added 2026-12-03. The studio itself only offers Print -> Save as PDF.
   This add-on adds a real "Download PDF" button that builds a PDF file
   directly from the app's own print pages (.print-only-root .print-book-page)
   so buyers can download the finished book in one click.
   It never touches the app's own code or data. If anything fails it falls
   back to the app's normal Print flow. */
(function () {
  'use strict';
  if (window.__hwrDownloadAddon) return;
  window.__hwrDownloadAddon = true;

  var JSPDF_URLS = [
    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
  ];
  var H2C_URLS = [
    'https://cdnjs.cloudflare.com/ajax/libs/html2canvas-pro/1.5.8/html2canvas-pro.min.js',
    'https://cdn.jsdelivr.net/npm/html2canvas-pro@1.5.8/dist/html2canvas-pro.min.js',
    'https://unpkg.com/html2canvas-pro@1.5.8/dist/html2canvas-pro.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
  ];

  function loadScript(url) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = url;
      s.onload = function () { resolve(url); };
      s.onerror = function () { reject(new Error('load failed: ' + url)); };
      document.head.appendChild(s);
    });
  }
  function loadFirst(urls, test) {
    var chain = Promise.reject(new Error('start'));
    urls.forEach(function (u) {
      chain = chain.catch(function () { return loadScript(u); });
    });
    return chain.then(function () {
      if (test && !test()) throw new Error('library missing after load');
    });
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- UI: floating button + progress toast ---------- */
  var style = document.createElement('style');
  style.textContent =
    '#hwr-dl-btn{position:fixed;right:18px;bottom:18px;z-index:2147483000;background:#E07A5F;color:#fff;' +
    'font-family:Nunito,"Segoe UI",system-ui,Arial,sans-serif;font-size:16.5px;font-weight:800;border:none;' +
    'border-radius:999px;padding:14px 24px;cursor:pointer;box-shadow:0 8px 24px rgba(27,54,93,.35);display:none}' +
    '#hwr-dl-btn:hover{background:#c96347}#hwr-dl-btn[disabled]{opacity:.65;cursor:wait}' +
    '#hwr-dl-toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:2147483000;' +
    'background:#1B365D;color:#FFD166;font-family:Nunito,"Segoe UI",system-ui,Arial,sans-serif;font-size:15.5px;' +
    'font-weight:700;border-radius:10px;padding:12px 20px;box-shadow:0 8px 24px rgba(27,54,93,.35);display:none;' +
    'max-width:88vw;text-align:center}';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'hwr-dl-btn';
  btn.type = 'button';
  btn.textContent = '\u2B07\uFE0F Download PDF';
  var toast = document.createElement('div');
  toast.id = 'hwr-dl-toast';
  function showToast(msg) { toast.textContent = msg; toast.style.display = 'block'; }
  function hideToast() { toast.style.display = 'none'; }
  function mount() {
    if (!document.body) return false;
    if (!btn.parentNode) document.body.appendChild(btn);
    if (!toast.parentNode) document.body.appendChild(toast);
    return true;
  }

  /* Show the button only when the studio is unlocked: the app shows a
     "Print PDF (N pp)" control in its header once a licence is active. */
  function appPrintButton() {
    var els = document.querySelectorAll('button, a');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].textContent || '').trim();
      if (/Print \/ Save Full Book PDF/i.test(t)) return els[i];
    }
    for (var j = 0; j < els.length; j++) {
      var t2 = (els[j].textContent || '').trim();
      if (/^Print PDF/i.test(t2)) return els[j];
    }
    return null;
  }
  function expectedPages() {
    var els = document.querySelectorAll('button, a, span, div');
    for (var i = 0; i < els.length; i++) {
      var m = (els[i].textContent || '').match(/Print PDF \((\d+)\s*pp\)/i);
      if (m) return parseInt(m[1], 10);
    }
    var m2 = document.body && document.body.innerText.match(/(\d+)\s*exact pages/i);
    return m2 ? parseInt(m2[1], 10) : 0;
  }
  function tick() {
    if (!mount()) return;
    var unlocked = !!appPrintButton();
    btn.style.display = unlocked ? 'block' : 'none';
  }
  setInterval(tick, 1000);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tick);
  } else { tick(); }

  /* ---------- make sure the print root holds the FULL book ---------- */
  function printPages() {
    return document.querySelectorAll('.print-only-root .print-book-page');
  }
  function ensureFullBookPages() {
    var want = expectedPages();
    var have = printPages().length;
    if (have > 0 && (want === 0 || have >= want)) return Promise.resolve(have);
    /* Ask the app itself to prepare the full book for printing, while
       temporarily swallowing the print dialog call. */
    var originalPrint = window.print;
    window.print = function () { /* swallowed by add-on */ };
    var b = appPrintButton();
    if (b) b.click();
    return sleep(1800).then(function () {
      window.print = originalPrint;
      return printPages().length;
    }).catch(function () {
      window.print = originalPrint;
      return printPages().length;
    });
  }

  /* ---------- capture the pages into a real PDF ---------- */
  function detectPaperInches() {
    var txt = document.body ? document.body.innerText : '';
    if (/\bA4\b/.test(txt) && /paper/i.test(txt)) return { w: 8.27, h: 11.69, name: 'a4' };
    return { w: 8.5, h: 11, name: 'letter' };
  }
  function fileName() {
    var root = document.querySelector('.print-only-root');
    var txt = root ? root.innerText : '';
    var m = txt.match(/belongs to\s+([A-Za-z][A-Za-z' -]{0,30})/i) ||
            txt.match(/Personalized for\s+([A-Za-z][A-Za-z' -]{0,30})/i) ||
            (document.body.innerText || '').match(/Personalized for\s+([A-Za-z][A-Za-z' -]{0,30})/i);
    var name = m ? m[1].trim().replace(/\s+/g, '-') : '';
    return name ? 'Handwriting-Workbook-' + name + '.pdf' : 'Handwriting-Workbook.pdf';
  }

  function buildPdf() {
    var paper = detectPaperInches();
    var pxW = Math.round(paper.w * 96);   /* CSS px at 96dpi */
    var pxH = Math.round(paper.h * 96);

    /* Clone the print root off-screen at exact page size so the hidden
       print layout becomes measurable and capturable. */
    var srcRoot = document.querySelector('.print-only-root');
    if (!srcRoot) return Promise.reject(new Error('print root not found'));
    var sandbox = document.createElement('div');
    sandbox.setAttribute('aria-hidden', 'true');
    sandbox.style.cssText = 'position:absolute;left:-100000px;top:0;width:' + pxW + 'px;' +
      'background:#ffffff;z-index:-1;pointer-events:none;';
    var clone = srcRoot.cloneNode(true);
    clone.removeAttribute('aria-hidden');
    clone.style.cssText = 'display:block!important;visibility:visible!important;background:#ffffff;margin:0;padding:0;';
    sandbox.appendChild(clone);
    document.body.appendChild(sandbox);

    var pages = clone.querySelectorAll('.print-book-page');
    for (var i = 0; i < pages.length; i++) {
      var p = pages[i];
      p.style.cssText += ';display:flex!important;visibility:visible!important;width:' + pxW + 'px!important;' +
        'height:' + pxH + 'px!important;max-height:' + pxH + 'px!important;overflow:hidden!important;' +
        'margin:0!important;box-shadow:none!important;border:none!important;border-radius:0!important;' +
        'page-break-after:auto!important;break-after:auto!important;background:#ffffff;';
    }
    if (!pages.length) {
      document.body.removeChild(sandbox);
      return Promise.reject(new Error('no pages to capture'));
    }

    var jsPDF = window.jspdf.jsPDF;
    var pdf = new jsPDF({ unit: 'in', format: [paper.w, paper.h], orientation: 'portrait', compress: true });

    var chain = Promise.resolve();
    var total = pages.length;
    pages.forEach(function (pageEl, idx) {
      chain = chain.then(function () {
        showToast('Building your PDF\u2026 page ' + (idx + 1) + ' of ' + total);
        return window.html2canvas(pageEl, {
          scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false
        }).then(function (canvas) {
          var img = canvas.toDataURL('image/jpeg', 0.92);
          if (idx > 0) pdf.addPage([paper.w, paper.h], 'portrait');
          pdf.addImage(img, 'JPEG', 0, 0, paper.w, paper.h);
        });
      });
    });

    return chain.then(function () {
      pdf.save(fileName());
      document.body.removeChild(sandbox);
    }).catch(function (err) {
      try { document.body.removeChild(sandbox); } catch (e) { /* ignore */ }
      throw err;
    });
  }

  /* ---------- click flow ---------- */
  var busy = false;
  btn.addEventListener('click', function () {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    var originalLabel = btn.textContent;
    btn.textContent = 'Preparing\u2026';
    showToast('Preparing your book for download\u2026');

    Promise.all([
      loadFirst(JSPDF_URLS, function () { return !!(window.jspdf && window.jspdf.jsPDF); }),
      loadFirst(H2C_URLS, function () { return !!window.html2canvas; })
    ]).then(function () {
      return ensureFullBookPages();
    }).then(function (count) {
      if (!count) throw new Error('book pages not ready');
      return buildPdf();
    }).then(function () {
      showToast('\u2705 Your PDF download has started!');
      setTimeout(hideToast, 4000);
    }).catch(function () {
      showToast('The one-click download hit a problem \u2014 opening Print instead, so you can save the PDF from there.');
      setTimeout(function () { hideToast(); try { window.print(); } catch (e) { /* ignore */ } }, 1800);
    }).then(function () {
      busy = false;
      btn.disabled = false;
      btn.textContent = originalLabel;
    });
  });
})();
