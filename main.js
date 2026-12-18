/* Rooftop 164 · La Oroya */
(function () {
  "use strict";

  var WA = "51978469836";
  var CARTA_URL = "https://ariwdev09.github.io/rooftop-164-demo/#carta";
  var U = function (id, w) { return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 800) + "&q=70"; };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------------- Carta (transcrita de la pizarra del local) ---------------- */
  var FOOD = [
    {
      id: "fusion", name: "Parrillas fusión", icon: "fuego", img: U("1555939594-58d7cb561ad1"),
      intro: "Cortes seleccionados, cocción al carbón y leña local. Cada plato tiene su bebida de maridaje. <em>Pastas fusión hechas a mano con sémola andina y huevo de corral.</em>",
      items: [
        { n: "Brochetas de pollo en salsa de maracuyá y romero", p: 30, pair: "Con maridaje ron tonic", pp: 50 },
        { n: "Pechuga de pollo al grill con reducción de maracuyá y kion", p: 30, pair: "Con maridaje pisco collins de jamaica", pp: 50 },
        { n: "Parrillada mixta \"Altitud\"", d: "Para 2 personas.", p: 45, pair: "Con maridaje pisctonic de frutas de estación", pp: 70 }
      ]
    },
    {
      id: "pastas", name: "Pastas clásicas", icon: "pasta", img: U("1551183053-bf91a1d81141"),
      items: [
        { n: "Spaghetti a la boloñesa clásica", p: 25 },
        { n: "Fettuccine Alfredo con pollo a la parrilla", p: 25 },
        { n: "Fettuccine a la huancaína con saltado", p: 25 },
        { n: "Fettuccine al pesto andino", d: "Acompañado de bisteck a la parrilla.", p: 25 },
        { n: "Spaghetti carbonara clásica", d: "Acompañado de pollo a la parrilla.", p: 25 }
      ]
    },
    {
      id: "parrillas", name: "Parrillas clásicas", icon: "parrilla", img: U("1600891964092-4316c288032e"),
      intro: "Escoge para 1 o para 2 (para compartir).",
      items: [
        { n: "Bife clásico" },
        { n: "Costillar andino", p: 36 },
        { n: "Picaña", p: 80 },
        { n: "Lomo fino" },
        { n: "Lomo strogonoff", p: 32 }
      ]
    },
    {
      id: "fuego", name: "Del fuego", icon: "brocheta", img: U("1558030006-450675393462"),
      items: [
        { n: "Lomo saltado al jugo", d: "Trozos de lomo de res salteados a fuego alto, jugosos, con cebolla y pimiento, realzados con su propio jugo de cocción. Intenso y aromático, con papas y arroz blanco.", p: 31, tag: "Clásico" },
        { n: "Anticuchos de corazón tradicionales", d: "Acompañamiento: papas doradas y choclo.", p: 21 },
        { n: "Pechuga de pollo a la parrilla", d: "Acompañamiento: arroz chaufa serrano o papas nativas.", p: 30 },
        { n: "Brochetas mixtas", d: "Acompañamiento: papas doradas y mayonesa de hierbas.", p: 30 }
      ]
    },
    {
      id: "hamburguesas", name: "Hamburguesas", icon: "burger", img: U("1568901346375-23c9450c58cd"),
      items: [
        { n: "Hamburguesa clásica americana", d: "Con papas fritas rústicas y salsa BBQ casera.", p: 20 },
        { n: "Hamburguesa criolla peruana", d: "Con papas nativas fritas y mayonesa de rocoto.", p: 25 },
        { n: "Belfort Burger", d: "Crujiente: un impacto sonoro por el tocino premium, el toque ahumado de la carne y el plus de la salsa Belfort.", p: 25, tag: "De la casa" }
      ]
    },
    {
      id: "salchipapas", name: "Salchipapas", icon: "papas", img: U("1573080496219-bb080dd4f877"),
      items: [
        { n: "Salchipapa \"A fuego\"", p: 25 },
        { n: "Salchipapa rústica", p: 21 }
      ]
    },
    {
      id: "arroces", name: "Arroz fusión y chaufas", icon: "arroz", img: U("1603133872878-684f208fb84b"),
      items: [
        { n: "Arroz fusión oriental de lomo al pisco", d: "Acompañamiento: plátano frito crocante y salsa de rocoto dulce.", p: 30 },
        { n: "Arroz fusión oriental de pollo", d: "Aceite de ajonjolí, cebolla china y toques de ralladura de limón sutil.", p: 35 },
        { n: "Arroz fusión oriental con tempura de pollo", d: "Una fusión milenaria que deja experiencias grabadas en el paladar.", p: 30 },
        { n: "Arroz fusión oriental con cecina premium", d: "Fusión de oriente a oriente: un festín de sabores amazónicos.", p: 35 }
      ]
    },
    {
      id: "alitas", name: "Alitas grandes", icon: "alita", img: U("1608039755401-742074f0548d"), wide: true,
      intro: "Alitas crispy grandes, bañadas en la salsa que elijas.",
      items: [
        { n: "Salsa acevichada", p: 22 },
        { n: "Salsa BBQ", p: 22 },
        { n: "Salsa búfalo", p: 22 },
        { n: "Salsa de maracuyá dulce", p: 22 },
        { n: "Bañadas en salsa", p: 22 },
        { n: "Rooftop tropical, sabor afrutado", p: 22 },
        { n: "Salsa pachamanquera", p: 22 },
        { n: "Salsa anticuchera", p: 22 },
        { n: "Salsa amazónica", p: 22 },
        { n: "Picante 164", p: 22, tag: "164" },
        { n: "Festival de alitas", d: "Para probar varias salsas.", p: 45 }
      ]
    },
    {
      id: "tablas", name: "Tablas de carnes", icon: "tabla", img: U("1544025162-d76694265947"),
      intro: "Para 2 personas.",
      items: [
        { n: "Asado de tira BBQ andino", d: "Descripción gourmet, para 2 personas.", p: 52 },
        { n: "Asado de tira ranchero", d: "Acompañado de queso paria y tostadas de pan serrano. Para 2 personas.", p: 56 }
      ]
    },
    {
      id: "viernes", name: "Solo los viernes", icon: "olla", img: null,
      items: [
        { n: "Caldo de gallina acevichado", d: "Acompañado de guarnición andina.", p: 25, tag: "Viernes" }
      ]
    }
  ];

  var SPIRITS = [
    { name: "Pisco", icon: "copa", items: [["Pisco sour clásico / maracuyá", 18], ["Chilcano clásico / maracuyá", 18], ["Algarrobina", 18], ["Machu Picchu", 18], ["Pisco punch", 18]] },
    { name: "Ron", icon: "roca", items: [["Cuba libre", 15], ["Mojito clásico / maracuyá / arándano", 18], ["Daiquiri clásico / maracuyá", 18], ["Pantera rosa", 18], ["Blue Hawaii", 18], ["Piña colada", 18]] },
    { name: "Vodka", icon: "copa", items: [["Espresso martini", 18], ["Apple martini", 18], ["Dirty Shirley", 15], ["Ruso blanco", 15], ["Orgasmo múltiple", 18]] },
    { name: "Gin", icon: "limon", items: [["Negroni", 20], ["Gin & tonic", 22], ["Gin & gin", 20], ["London coffee", 22], ["Clover club", 22]] },
    { name: "Tequila", icon: "limon", items: [["Tequila sunrise", 15], ["Margarita clásica", 15], ["Blue margarita", 15], ["Margarita tropical", 18], ["Margarita corona", 25]] },
    { name: "Whiskey", icon: "roca", items: [["On the rocks", 18], ["El padrino", 18], ["Whiskey sour", 20], ["Old fashioned", 18]] }
  ];
  var TIKIS = [["Amor en llamas", 25], ["Satanás", 25], ["Mai tai", 25], ["Singapore sling", 25]];

  var SOFT = [
    { name: "Limonadas", icon: "limon", vj: true, items: [["Clásica", 8, 12], ["Frozen", 8, 13], ["Hierba buena", 8, 15], ["Fresa", 8, 15], ["Maracumango", 8, 15], ["Arándanos", 10, 18]] },
    { name: "Calientes", icon: "taza", vj: true, items: [["Clásico", 10, 25], ["Naranja", 12, 30], ["Maracuyá", 12, 30], ["Menta", 12, 30], ["Jamaica", 12, 30]] },
    { name: "Mocktails", icon: "copa", items: [["Shirley Temple", 12], ["Sunrise", 12], ["Coco loco / Mango loco", 12]] },
    { name: "Frappés", icon: "taza", items: [["Clásico", 10], ["Oreo", 12], ["Mango", 12], ["Lúcuma", 12]] },
    { name: "Infusiones", icon: "taza", items: [["Mix del Ande (menta, muña, coco)", 8], ["Mix tropical (naranja, durazno, coco)", 8], ["Mix pasión (hibisco, rosas, lavanda)", 8], ["Manzanilla", 5], ["Té", 5], ["Anís", 5]] }
  ];

  var DAYS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  var OPEN = [18.5, 24]; // 6:30 p.m. a 12 a.m., todos los días

  /* ---------------- Utilidades ---------------- */
  var icon = function (n) { return '<svg aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var price = function (p) { return p == null ? "" : "S/ " + p; };

  function moonSVG(p) {
    var r = 10, c = 12, rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
    var dark = '<circle class="ph-dark" cx="12" cy="12" r="10"/>';
    if (p <= 0.02 || p >= 0.98) return '<svg viewBox="0 0 24 24">' + dark + "</svg>";
    var waxing = p < 0.5, crescent = p < 0.25 || p > 0.75;
    var outer = waxing ? 1 : 0;
    var term = waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0);
    var d = "M" + c + " " + (c - r) + " A" + r + " " + r + " 0 0 " + outer + " " + c + " " + (c + r) +
            " A" + rx.toFixed(2) + " " + r + " 0 0 " + term + " " + c + " " + (c - r) + "Z";
    return '<svg viewBox="0 0 24 24">' + dark + '<path class="ph-lit" d="' + d + '"/></svg>';
  }
  function drawPhase(el, p) { el.dataset.phase = p; el.innerHTML = moonSVG(+p); }
  function drawPhases(root) { $$(".phase", root).forEach(function (el) { drawPhase(el, el.dataset.phase || 0.5); }); }

  function peruNow() { var d = new Date(Date.now() - 5 * 3600e3); return { day: d.getUTCDay(), h: d.getUTCHours() + d.getUTCMinutes() / 60, date: d }; }

  /* ---------------- Render: carta ---------------- */
  function itemHTML(it) {
    return '<li class="item"><div class="item__row"><span class="item__name">' + esc(it.n) +
      (it.tag ? '<span class="item__tag">' + esc(it.tag) + "</span>" : "") +
      '</span><span class="item__dots"></span><span class="item__price">' + price(it.p) + "</span></div>" +
      (it.d ? '<p class="item__desc">' + esc(it.d) + "</p>" : "") +
      (it.pair ? '<span class="item__pair">' + icon("copa") + esc(it.pair) + " · S/ " + it.pp + "</span>" : "") + "</li>";
  }
  $("#menu-food").innerHTML = FOOD.map(function (c) {
    var media = c.img
      ? '<div class="cat__media"><img src="' + c.img + '" alt="" loading="lazy" /></div>'
      : '<div class="cat__media cat__media--none">' + icon(c.icon) + "</div>";
    return '<article class="cat' + (c.wide ? " cat--wide" : "") + '" id="cat-' + c.id + '">' + media +
      '<div class="cat__body"><div class="cat__head">' + icon(c.icon) + "<h3>" + c.name + "</h3></div>" +
      (c.intro ? '<p class="cat__intro">' + c.intro + "</p>" : "") +
      '<ul class="items">' + c.items.map(itemHTML).join("") + "</ul></div></article>";
  }).join("");
  $("#chips").innerHTML = FOOD.map(function (c) { return '<a href="#cat-' + c.id + '" data-cat="' + c.id + '">' + icon(c.icon) + c.name + "</a>"; }).join("");

  /* ---------------- Render: barra ---------------- */
  var simple = function (a) { return itemHTML({ n: a[0], p: a[1] }); };
  $("#spirits").innerHTML = SPIRITS.map(function (s) {
    return '<div class="spirit"><div class="spirit__head">' + icon(s.icon) + "<h4>" + s.name + '</h4></div><ul class="items">' + s.items.map(simple).join("") + "</ul></div>";
  }).join("");
  $("#tikis").innerHTML = TIKIS.map(simple).join("");
  $("#soft").innerHTML = SOFT.map(function (s) {
    var body = s.vj
      ? '<table class="vj"><thead><tr><th></th><th>V</th><th>J</th></tr></thead><tbody>' + s.items.map(function (r) { return "<tr><td>" + r[0] + "</td><td>S/ " + r[1] + "</td><td>S/ " + r[2] + "</td></tr>"; }).join("") + "</tbody></table>"
      : '<ul class="items">' + s.items.map(simple).join("") + "</ul>";
    return '<div class="soft__card' + (s.vj ? "" : "") + '"><div class="spirit__head">' + icon(s.icon) + "<h4>" + s.name + "</h4></div>" + body + "</div>";
  }).join("");

  /* ---------------- Render: semana, horario, esta noche ---------------- */
  var now = peruNow();
  var order = [1, 2, 3, 4, 5, 6, 0];
  var plan = { 5: "Caldo de gallina acevichado y noche de juerga", 6: "Noche de juerga: música, tragos y amigos" };
  $("#week").innerHTML = order.map(function (d, i) {
    var hot = d === 5 || d === 6;
    return '<div class="day' + (hot ? " day--hot" : "") + (d === now.day ? " day--today" : "") + '"><b>' + DAYS[d].slice(0, 3) + "</b><span>" +
      (plan[d] || "Cócteles y cocina fusión desde las 6:30 p.m.") + '</span><i class="phase" data-phase="' + (0.08 + i * 0.07).toFixed(2) + '"></i></div>';
  }).join("");
  $("#hours").innerHTML = order.map(function (d) {
    return '<li' + (d === now.day ? ' class="is-today"' : "") + "><span>" + DAYS[d] + (d === now.day ? " · hoy" : "") + "</span><span>6:30 p.m. – 12 a.m.</span></li>";
  }).join("");

  var isOpen = now.h >= OPEN[0] && now.h < OPEN[1];
  var st = $("#status");
  st.textContent = isOpen ? "Abierto ahora · hasta las 12 a.m." : "Hoy abrimos a las 6:30 p.m.";
  st.classList.toggle("is-open", isOpen);

  var tn = {
    5: { t: "Viernes de caldo y juerga", d: "Caldo de gallina acevichado con guarnición andina, y la juerga del fin de semana.", p: "S/ 25" },
    6: { t: "Sábado de juerga", d: "Música, cócteles de autor, tikis y alitas para la mesa.", p: "" }
  }[now.day] || { t: "Noche de cócteles y cocina fusión", d: "Prueba la Belfort Burger con un pisco sour o un gin & tonic, con la ciudad encendida detrás de los ventanales.", p: "" };
  $("#tonight").innerHTML = '<i class="phase" data-phase="0.18"></i><div><span class="tonight__day">Esta noche · ' + DAYS[now.day] + "</span><h3>" + tn.t + "</h3><p>" + tn.d + "</p></div>" + (tn.p ? '<span class="tonight__price">' + tn.p + "</span>" : "");

  drawPhases(document);

  /* ---------------- Navegación por secciones ---------------- */
  var views = $$(".view").map(function (v) { return v.id; });
  var current = null, eclipse = $("#eclipse"), nav = $("#nav"), burger = $("#burger");

  function setActive(id) {
    $$(".view").forEach(function (v) { v.classList.toggle("is-active", v.id === id); });
    $$("#nav a").forEach(function (a) { a.classList.toggle("is-active", a.dataset.view === id); });
    current = id;
    window.scrollTo(0, 0);
    document.title = id === "inicio" ? "Rooftop 164 · Bar y Restaurant Lounge en el 4.º piso, La Oroya" : $("#nav a[data-view='" + id + "']").textContent + " · Rooftop 164, La Oroya";
    stars.toggle(id === "inicio");
  }
  function go(id, from) {
    if (views.indexOf(id) < 0) id = "inicio";
    if (id === current) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (!current || matchMedia("(prefers-reduced-motion: reduce)").matches) { setActive(id); return; }
    var r = from ? from.getBoundingClientRect() : { left: innerWidth / 2, width: 0, top: 0, height: 0 };
    eclipse.style.setProperty("--x", r.left + r.width / 2 + "px");
    eclipse.style.setProperty("--y", r.top + r.height / 2 + "px");
    eclipse.classList.remove("is-on"); void eclipse.offsetWidth; eclipse.classList.add("is-on");
    setTimeout(function () { setActive(id); }, 340);
    setTimeout(function () { eclipse.classList.remove("is-on"); }, 800);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-view]");
    if (a) {
      e.preventDefault();
      closeMenu();
      if (location.hash !== "#" + a.dataset.view) history.pushState(null, "", "#" + a.dataset.view);
      go(a.dataset.view, a.querySelector(".phase") || a);
      return;
    }
    var c = e.target.closest("a[data-cat]");
    if (c) {
      e.preventDefault();
      var t = $("#cat-" + c.dataset.cat);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  window.addEventListener("popstate", function () { go(location.hash.slice(1) || "inicio"); });
  window.addEventListener("hashchange", function () { go(location.hash.slice(1) || "inicio"); });

  function closeMenu() { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", String(open));
  });

  // Chip activo según la categoría visible
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) {
          var id = x.target.id.replace("cat-", "");
          $$("#chips a").forEach(function (a) { a.classList.toggle("is-on", a.dataset.cat === id); });
          var on = $("#chips a.is-on"); if (on) on.parentNode.scrollTo({ left: on.offsetLeft - 20, behavior: "smooth" });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$(".cat").forEach(function (c) { io.observe(c); });
  }

  /* ---------------- Estrellas que titilan ---------------- */
  var stars = (function () {
    var cv = $("#stars"), ctx = cv.getContext("2d"), pts = [], raf = 0, on = false;
    function size() {
      var dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = cv.offsetWidth * dpr; cv.height = cv.offsetHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      var n = Math.round(cv.offsetWidth * cv.offsetHeight / 9000);
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * cv.offsetWidth, y: Math.random() * cv.offsetHeight * 0.6, r: Math.random() * 1.1 + 0.2, s: Math.random() * 2 + 0.5, o: Math.random() * 6 });
    }
    function frame(t) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i], a = 0.35 + 0.65 * Math.abs(Math.sin(t / 1000 * p.s * 0.6 + p.o));
        ctx.globalAlpha = a * (1 - p.y / (cv.offsetHeight * 0.65));
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (on) raf = requestAnimationFrame(frame);
    }
    addEventListener("resize", function () { if (on) size(); });
    return {
      toggle: function (v) {
        if (v === on) return; on = v;
        if (on && !matchMedia("(prefers-reduced-motion: reduce)").matches) { size(); raf = requestAnimationFrame(frame); }
        else cancelAnimationFrame(raf);
      }
    };
  })();

  /* ---------------- QR e impresión ---------------- */
  function qrSVG() {
    if (typeof qrcode !== "function") return "";
    var q = qrcode(0, "M"); q.addData(CARTA_URL); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }
  var svg = qrSVG();
  if (svg) { $("#qr").innerHTML = svg; $("#print-qr").innerHTML = svg; }
  else $("#qr-box").style.display = "none";
  $("#print-btn").addEventListener("click", function () { window.print(); });

  /* ---------------- Galería ---------------- */
  var lb = $("#lightbox");
  $$(".gallery__item").forEach(function (b) {
    b.addEventListener("click", function () { $("img", lb).src = b.dataset.full; $("img", lb).alt = $("img", b).alt; lb.hidden = false; });
  });
  lb.addEventListener("click", function () { lb.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { lb.hidden = true; closeMenu(); } });

  /* ---------------- Reserva por WhatsApp ---------------- */
  var form = $("#reserve-form"), people = 2, out = $("#people");
  var today = now.date.toISOString().slice(0, 10);
  form.fecha.min = today;
  $$(".stepper button").forEach(function (b) {
    b.addEventListener("click", function () { people = Math.min(40, Math.max(1, people + +b.dataset.step)); out.textContent = people; progress(); });
  });
  function progress() {
    var done = [form.nombre.value.trim(), form.fecha.value, form.hora.value].filter(Boolean).length;
    var p = [0.05, 0.2, 0.35, 0.5][done];
    drawPhase($("#form-moon"), p);
    $("#form-step").textContent = done === 3 ? "Luna llena: tu reserva está lista" : "Completa tu reserva (" + done + " de 3)";
  }
  form.addEventListener("input", progress);
  form.addEventListener("change", progress);
  progress();
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("#form-err");
    if (!form.nombre.value.trim() || !form.fecha.value || !form.hora.value) { err.textContent = "Completa tu nombre, la fecha y la hora."; return; }
    err.textContent = "";
    var f = form.fecha.value.split("-");
    var dia = DAYS[new Date(Date.UTC(+f[0], +f[1] - 1, +f[2])).getUTCDay()];
    var occ = (form.querySelector("input[name=ocasion]:checked") || {}).value || "Cena";
    var msg = "Hola Rooftop 164, quiero reservar una mesa.\n" +
      "Nombre: " + form.nombre.value.trim() + "\n" +
      "Fecha: " + dia + " " + f[2] + "/" + f[1] + "/" + f[0] + "\n" +
      "Hora: " + form.hora.value + "\n" +
      "Personas: " + people + "\n" +
      "Ocasión: " + occ +
      (form.nota.value.trim() ? "\nNota: " + form.nota.value.trim() : "");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Inicio ---------------- */
  go(location.hash.slice(1) || "inicio");
  var loader = $("#loader");
  var seen = false;
  try { seen = sessionStorage.getItem("r164") === "1"; sessionStorage.setItem("r164", "1"); } catch (e) {}
  setTimeout(function () { loader.classList.add("is-done"); }, seen ? 0 : 1700);
})();
