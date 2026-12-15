/* Handwriting Workbook Studio Pro - licence expiry revalidation on load.
   The app restores a saved licence session from localStorage without
   re-checking it, so an expired demo code would keep working. This addon
   re-verifies the saved session against the License API on every load,
   stores the server-returned expiry, and locks the tool again when the
   code has expired. Network failures keep the session (offline grace),
   unless a previously stored expiry has already passed. */
(function () {
  'use strict';
  var API_URL = 'https://script.google.com/macros/s/AKfycbxeKlBFFzQbpJ1qhO-T_apyFk7p4qVR5LXfbac-9XU6o2wPGQ3uKxxyjydkYB2Es_E/exec';
  var STORAGE_KEY = 'hwsp_licence_session_v1';
  var NOTICE_KEY = 'hwsp_licence_expired_notice';
  var TEST_CODES = ['HWR-TEST01', 'HWR-TEST02'];

  function readSession() {
    try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null'); }
    catch (e) { return null; }
  }
  function writeSession(session) {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session)); } catch (e) {}
  }
  function banner(message) {
    function show() {
      if (document.getElementById('hwr-licence-banner')) return;
      var bar = document.createElement('div');
      bar.id = 'hwr-licence-banner';
      bar.setAttribute('role', 'alert');
      bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#7C2D12;color:#FFF7ED;padding:10px 44px 10px 16px;font:600 14px/1.45 system-ui,-apple-system,Segoe UI,Arial,sans-serif;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,.25)';
      bar.textContent = message;
      var close = document.createElement('button');
      close.textContent = '\u00D7';
      close.setAttribute('aria-label', 'Dismiss');
      close.style.cssText = 'position:absolute;right:10px;top:4px;background:none;border:0;color:inherit;font-size:20px;cursor:pointer;line-height:1';
      close.onclick = function () { bar.remove(); };
      bar.appendChild(close);
      document.body.appendChild(bar);
    }
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show);
  }
  function fmtExpiry(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    try {
      return d.toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) + ' (Dhaka time)';
    } catch (e) { return d.toLocaleString(); }
  }
  function lockExpired(expires) {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    try { window.sessionStorage.setItem(NOTICE_KEY, expires || ''); } catch (e) {}
    window.location.reload();
  }

  // Show the expired notice once, on the lock screen after reload.
  try {
    var notice = window.sessionStorage.getItem(NOTICE_KEY);
    if (notice !== null) {
      window.sessionStorage.removeItem(NOTICE_KEY);
      banner('Your demo licence has expired' + (notice ? ' on ' + fmtExpiry(notice) : '') + '. Please contact support to continue using Handwriting Workbook Studio Pro.');
    }
  } catch (e) {}

  // Surface a clear expired message on the unlock form (the app itself
  // does not know the code_expired error yet) and remember the expiry
  // returned by a successful unlock.
  if (window.fetch && !window.__hwrExpiryFetchPatched) {
    window.__hwrExpiryFetchPatched = true;
    var nativeFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var result = nativeFetch(input, init);
      if (url.indexOf(API_URL) === 0) {
        result.then(function (response) {
          try {
            response.clone().json().then(function (data) {
              if (!data) return;
              if (data.ok === false && data.error === 'code_expired') {
                banner('This licence code has expired' + (data.expires ? ' on ' + fmtExpiry(data.expires) : '') + '. Please contact support for a new code.');
              }
              if (data.ok === true && data.expires) {
                setTimeout(function () {
                  var session = readSession();
                  if (session) { session.expires = data.expires; writeSession(session); }
                }, 600);
              }
            }).catch(function () {});
          } catch (e) {}
        }).catch(function () {});
      }
      return result;
    };
  }

  // Revalidate the saved session on load.
  var session = readSession();
  if (!session || !session.buyerName || !session.licenceCode) return;
  var code = String(session.licenceCode).trim().toUpperCase();
  if (session.mode === 'test' || TEST_CODES.indexOf(code) !== -1) return;

  if (session.expires && Date.now() > new Date(session.expires).getTime()) {
    lockExpired(session.expires);
    return;
  }

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ name: session.buyerName, code: code })
  }).then(function (r) { return r.json(); }).then(function (data) {
    if (!data) return;
    if (data.ok === true) {
      var current = readSession();
      if (current && String(current.licenceCode).toUpperCase() === code) {
        current.expires = data.expires || null;
        current.verifiedAt = new Date().toISOString();
        writeSession(current);
      }
      if (data.expires) {
        banner('Demo licence active \u2014 expires ' + fmtExpiry(data.expires) + '.');
      }
    } else if (data.error === 'code_expired' || data.error === 'invalid_code' || data.error === 'code_registered_to_another_name') {
      lockExpired(data.expires || session.expires || '');
    }
  }).catch(function () { /* offline: keep session unless stored expiry passed */ });
})();
