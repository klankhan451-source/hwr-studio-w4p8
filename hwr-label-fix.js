/* Handwriting Workbook Studio Pro - label accuracy fix.
   The Numbers/Alphabet modules contain 0-20 / A-Z, but age presets
   select subsets (e.g. Ages 4-7 = Numbers 0-10, Ages 3-5 = Letters
   A-J). Static module titles therefore claimed ranges the generated
   book did not contain. This addon relabels contents/headers to the
   range actually included, fixes the Quick Start preset blurbs, and
   shrinks the cover title / long nameplate text so it cannot clip. */
(function () {
  'use strict';
  function fixText(s) {
    s = s.replace('Big tracing letters A\u2013Z, numbers 0\u201310', 'Big tracing letters A\u2013J, numbers 0\u201310');
    s = s.replace('Complete letters A\u2013Z, numbers 0\u201320', 'Complete letters A\u2013Z, numbers 0\u201310');
    s = s.replace(/Numbers 0\u201320 \((\d+) pages\)/g, function (m, n) {
      if (n === '11') return 'Numbers 0\u201310 (11 pages)';
      if (n === '10') return 'Numbers 11\u201320 (10 pages)';
      if (n === '21') return m;
      return 'Numbers (' + n + ' pages)';
    });
    s = s.replace(/Print Alphabet A\u2013Z \((\d+) pages\)/g, function (m, n) {
      if (n === '10') return 'Print Alphabet A\u2013J (10 pages)';
      if (n === '6') return 'Print Alphabet A\u2013F (6 pages)';
      if (n === '26') return m;
      return 'Print Alphabet (' + n + ' pages)';
    });
    if (s.trim() === 'Numbers 0\u201320') s = s.replace('Numbers 0\u201320', 'Numbers');
    if (s.trim() === 'Print Alphabet A\u2013Z') s = s.replace('Print Alphabet A\u2013Z', 'Print Alphabet');
    return s;
  }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || /SCRIPT|STYLE|TEXTAREA|INPUT/.test(p.tagName)) continue;
      var v = fixText(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  }
  function fit() {
    document.querySelectorAll('*').forEach(function (el) {
      if (el.children.length || el.dataset.hwrFit) return;
      var t = (el.textContent || '').trim();
      var shrink = 0;
      if (t === 'HANDWRITING') shrink = 0.88;
      else if (/^[A-Z][A-Z0-9-]{8,}$/.test(t)) shrink = 0.85;
      if (!shrink) return;
      el.dataset.hwrFit = '1';
      var fs = parseFloat(window.getComputedStyle(el).fontSize);
      if (fs) el.style.fontSize = (fs * shrink) + 'px';
      el.style.letterSpacing = '0';
      el.style.whiteSpace = 'nowrap';
    });
  }
  var busy = false;
  function run() {
    if (busy || !document.body) return;
    busy = true;
    try { walk(document.body); fit(); } catch (e) {}
    busy = false;
  }
  new MutationObserver(function () { window.requestAnimationFrame(run); })
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
