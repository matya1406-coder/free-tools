// Privacy-friendly visit counting (Cloudflare Web Analytics) — prepared, not active yet.
// No tracking happens while CF_TOKEN is empty: no cookies, no requests, nothing collected.
// To activate (free): create a Cloudflare account, add hostname
// matya1406-coder.github.io under Web Analytics, copy the site token from
// "Manage site", and paste it between the quotes below. The token is public by
// design (it appears in page HTML); it is not a password or API key.
// Full Arabic steps: ANALYTICS_AR.md
(function () {
  var CF_TOKEN = "";
  if (!CF_TOKEN) return;
  var s = document.createElement("script");
  s.type = "module";
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
  document.body.appendChild(s);
})();
