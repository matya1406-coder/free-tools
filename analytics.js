// Privacy-friendly visit counting (Cloudflare Web Analytics) — active.
// Free Cloudflare Web Analytics for matya1406-coder.github.io: no cookies,
// aggregate visit counts only. The token below is public by design (it
// appears in page HTML); it is not a password or API key.
// Full Arabic steps: ANALYTICS_AR.md
(function () {
  var CF_TOKEN = "1604fd2a395d492d914beeb137e5f5e0";
  if (!CF_TOKEN) return;
  var s = document.createElement("script");
  s.type = "module";
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
  document.body.appendChild(s);
})();
