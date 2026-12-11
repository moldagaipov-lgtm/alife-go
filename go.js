// ALIFE — страница-переход на Kaspi со счётчиком источника.
// Настройки: впишите коды, когда создадите их (пустая строка = выключено).
var CONFIG = {
  goatcounter: "alife",   // код из goatcounter.com, напр. "alife" (для https://alife.goatcounter.com)
  tiktokPixel: "",   // ID пикселя TikTok (Ads Manager → Assets → Events)
  metaPixel: "",     // ID пикселя Meta (Events Manager)
  products: {
    ovosh:    { name: "Электрическая овощерезка", kaspi: "https://kaspi.kz/shop/p/elektricheskaja-ovoscherezka-alife-store-ak-1604-chernyi-seryi-163416854/" },
    portpled: { name: "Портплед",                 kaspi: "https://kaspi.kz/shop/p/portpled-alife-store-ksa759-natural-naja-kozha-40-l-132667357/" },
    konstruktor: { name: "Конструктор STEM 560 деталей", kaspi: "https://kaspi.kz/shop/p/konstruktor-alife-store-45300-stt-detalei-560-sht-161209312/" }
  }
};

(function () {
  var key = document.documentElement.getAttribute("data-product");
  var p = CONFIG.products[key];
  if (!p || !p.kaspi) { document.body.innerHTML = "<p>Ссылка скоро появится</p>"; return; }
  var params = new URLSearchParams(location.search);
  var from = (params.get("from") || "direct").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 20) || "direct";
  var target = p.kaspi;

  var link = document.getElementById("go");
  if (link) link.href = target;

  // GoatCounter: событие вида "ovosh/tiktok"
  if (CONFIG.goatcounter) {
    var img = new Image();
    img.src = "https://" + CONFIG.goatcounter + ".goatcounter.com/count?p=" +
      encodeURIComponent(key + "/" + from) + "&e=true&t=" + encodeURIComponent(p.name) +
      "&r=" + encodeURIComponent(document.referrer) + "&rnd=" + Math.random().toString(36).slice(2);
  }

  // TikTok Pixel
  if (CONFIG.tiktokPixel) {
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"]; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.load = function (e) { var n = "https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = n; ttq._t = ttq._t || {}; ttq._t[e] = +new Date; var a = d.createElement("script"); a.async = !0; a.src = n + "?sdkid=" + e + "&lib=" + t; var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(a, s) }; ttq.load(CONFIG.tiktokPixel); ttq.page(); ttq.track("ClickButton", { content_name: p.name, content_id: key }); }(window, document, "ttq");
  }

  // Meta Pixel
  if (CONFIG.metaPixel) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", CONFIG.metaPixel); fbq("track", "PageView"); fbq("track", "Lead", { content_name: p.name });
  }

  // Переход на Kaspi: пиксели получают ~0.6 c, без пикселей — почти сразу
  var delay = (CONFIG.tiktokPixel || CONFIG.metaPixel) ? 600 : 150;
  setTimeout(function () { location.replace(target); }, delay);
})();
