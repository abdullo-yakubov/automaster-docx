const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

// ── Icon helpers ──────────────────────────────────────────────────────────────
const { FaShieldAlt, FaExchangeAlt, FaCode, FaCheckCircle, FaTimesCircle,
        FaExclamationTriangle, FaGlobe, FaServer, FaLock, FaRocket,
        FaBolt, FaLayerGroup, FaTag, FaHistory, FaCogs, FaArrowRight } = require("react-icons/fa");
const { MdSecurity, MdApi } = require("react-icons/md");

async function iconPng(Icon, color = "#FFFFFF", size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(Icon, { color, size: String(size) })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ── Color palette ─────────────────────────────────────────────────────────────
const C = {
  bg:       "0F172A",  // dark navy
  bgCard:   "1E293B",  // card bg
  bgLight:  "FFFFFF",  // light bg
  teal:     "0D9488",  // primary teal
  tealDark: "0F766E",
  tealLight:"5EEAD4",
  amber:    "F59E0B",  // accent
  amberLight:"FCD34D",
  red:      "EF4444",
  green:    "10B981",
  blue:     "3B82F6",
  purple:   "8B5CF6",
  text:     "F8FAFC",
  textMuted:"94A3B8",
  textDark: "1E293B",
  codeBg:   "0D1117",
  codeBg2:  "161B22",
};

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.title = "Advanced API Concepts";
  pres.author = "API Academy";

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 1 — Title
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    // Left accent bar
    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.12, h:5.625, fill:{color:C.teal} });

    // Big left color block
    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:4.6, h:5.625, fill:{color:C.bgCard} });

    // Teal accent inside card
    s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:1.8, w:4.48, h:0.06, fill:{color:C.teal} });

    // Icons (shield + exchange)
    const shieldPng = await iconPng(FaShieldAlt, "#0D9488", 256);
    const exchPng   = await iconPng(FaExchangeAlt, "#F59E0B", 256);
    s.addImage({ data: shieldPng, x:0.45, y:0.4, w:0.8, h:0.8 });
    s.addImage({ data: exchPng,   x:1.45, y:0.4, w:0.8, h:0.8 });

    // Tag
    s.addText("ADVANCED API CONCEPTS", { x:0.45, y:1.35, w:4.0, h:0.35,
      fontSize:9, bold:true, color:C.tealLight, charSpacing:3, margin:0 });

    // Main title
    s.addText("CORS &\nAPI Versioning", { x:0.45, y:1.9, w:4.0, h:1.6,
      fontSize:38, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // Subtitle
    s.addText("Полное руководство с кодом,\nдиаграммами и живыми примерами", {
      x:0.45, y:3.6, w:4.0, h:0.85,
      fontSize:13, color:C.textMuted, margin:0 });

    // Right side — content blocks
    const blocks = [
      { icon: "🔐", title:"CORS",          desc:"Cross-Origin Resource Sharing — безопасность браузера", col:C.teal },
      { icon: "📦", title:"Версионирование",desc:"URL / Header / Query — управление версиями API",        col:C.amber },
      { icon: "💻", title:"Код + Примеры", desc:"Реальный C# код, тесты, конфигурации",                   col:C.blue },
    ];
    blocks.forEach((b, i) => {
      const y = 0.55 + i * 1.55;
      s.addShape(pres.shapes.RECTANGLE, { x:4.9, y, w:4.9, h:1.3,
        fill:{color:C.bgCard}, shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.25} });
      s.addShape(pres.shapes.RECTANGLE, { x:4.9, y, w:0.06, h:1.3, fill:{color:b.col} });
      s.addText(b.icon + "  " + b.title, { x:5.1, y:y+0.2, w:4.4, h:0.4,
        fontSize:16, bold:true, color:C.text, margin:0 });
      s.addText(b.desc, { x:5.1, y:y+0.65, w:4.5, h:0.5,
        fontSize:11, color:C.textMuted, margin:0 });
    });

    // Bottom bar
    s.addShape(pres.shapes.RECTANGLE, { x:0, y:5.3, w:10, h:0.325, fill:{color:C.tealDark} });
    s.addText("ASP.NET Core  •  REST API  •  Пошаговое объяснение  •  Лучшие практики", {
      x:0, y:5.3, w:10, h:0.325, align:"center", fontSize:10, color:C.text, bold:false, margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 2 — Agenda
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addText("Содержание курса", { x:0.5, y:0.25, w:9, h:0.55,
      fontSize:28, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });
    s.addShape(pres.shapes.RECTANGLE, { x:0.5, y:0.82, w:9, h:0.04, fill:{color:C.teal} });

    const items = [
      { num:"01", title:"Что такое CORS",         desc:"Same-Origin Policy, почему браузер блокирует запросы",   col:C.teal },
      { num:"02", title:"Preflight запросы",       desc:"OPTIONS, заголовки ответа, как браузер принимает решение", col:C.teal },
      { num:"03", title:"CORS в ASP.NET Core",     desc:"Политики, middleware, Dev vs Production",               col:C.teal },
      { num:"04", title:"API Версионирование",     desc:"Зачем нужно, когда и как применять",                   col:C.amber },
      { num:"05", title:"3 способа версионирования",desc:"URL / Header / Query — сравнение и примеры",           col:C.amber },
      { num:"06", title:"Код и тесты",             desc:"C# реализация, Integration тесты, Swagger",             col:C.blue },
      { num:"07", title:"Жизненный цикл версии",   desc:"Active → Deprecated → Sunset → Removed",               col:C.purple },
      { num:"08", title:"Всё вместе",              desc:"CORS + Versioning в одном проекте, лучшие практики",    col:C.green },
    ];

    items.forEach((item, i) => {
      const col = i < 4 ? 0 : 1;
      const row = i % 4;
      const x = col === 0 ? 0.5 : 5.25;
      const y = 1.05 + row * 1.08;

      s.addShape(pres.shapes.RECTANGLE, { x, y, w:4.5, h:0.88,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.2} });
      s.addShape(pres.shapes.RECTANGLE, { x, y, w:0.55, h:0.88, fill:{color:item.col} });
      s.addText(item.num, { x, y:y+0.18, w:0.55, h:0.5, align:"center",
        fontSize:16, bold:true, color:C.text, margin:0 });
      s.addText(item.title, { x:x+0.65, y:y+0.08, w:3.75, h:0.35,
        fontSize:12, bold:true, color:C.text, margin:0 });
      s.addText(item.desc, { x:x+0.65, y:y+0.47, w:3.75, h:0.32,
        fontSize:9.5, color:C.textMuted, margin:0 });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 3 — What is CORS (Same-Origin Policy)
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.95, fill:{color:C.teal} });
    s.addText("🔐  Что такое CORS?", { x:0.4, y:0, w:9, h:0.95, valign:"middle",
      fontSize:26, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // Definition box
    s.addShape(pres.shapes.RECTANGLE, { x:0.4, y:1.1, w:9.2, h:0.75,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.3} });
    s.addText("Cross-Origin Resource Sharing — механизм, который позволяет браузеру обращаться к ресурсам на другом домене/порту/протоколе.", {
      x:0.55, y:1.1, w:9.0, h:0.75, valign:"middle",
      fontSize:13, color:C.text, margin:0 });

    // Two columns: left = problem, right = solution
    // Left — Problem
    s.addShape(pres.shapes.RECTANGLE, { x:0.4, y:2.05, w:4.4, h:3.1,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.25} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.4, y:2.05, w:4.4, h:0.45, fill:{color:C.red} });
    s.addText("❌  ПРОБЛЕМА: Same-Origin Policy", { x:0.5, y:2.05, w:4.2, h:0.45, valign:"middle",
      fontSize:12, bold:true, color:C.text, margin:0 });

    const problems = [
      "localhost:3000  →  localhost:5000  ✗",
      "https://app.com  →  https://api.com  ✗",
      "http://site.com  →  https://site.com  ✗",
      "Разные протоколы = разные origins  ✗",
    ];
    problems.forEach((p, i) => {
      s.addShape(pres.shapes.RECTANGLE, { x:0.55, y:2.65+i*0.55, w:4.1, h:0.42,
        fill:{color:C.codeBg} });
      s.addText(p, { x:0.65, y:2.65+i*0.55, w:3.9, h:0.42, valign:"middle",
        fontSize:11, color:"EF4444", fontFace:"Consolas", margin:0 });
    });

    // Right — Solution
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:2.05, w:4.4, h:3.1,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.25} });
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:2.05, w:4.4, h:0.45, fill:{color:C.green} });
    s.addText("✅  РЕШЕНИЕ: CORS заголовки", { x:5.3, y:2.05, w:4.2, h:0.45, valign:"middle",
      fontSize:12, bold:true, color:C.text, margin:0 });

    s.addText("Сервер явно разрешает запросы:", {
      x:5.35, y:2.6, w:4.0, h:0.38, fontSize:11, color:C.textMuted, margin:0 });

    const headers = [
      { k:"Access-Control-Allow-Origin:", v:" *" },
      { k:"Access-Control-Allow-Methods:", v:" GET, POST" },
      { k:"Access-Control-Allow-Headers:", v:" Content-Type" },
    ];
    headers.forEach((h, i) => {
      s.addShape(pres.shapes.RECTANGLE, { x:5.3, y:3.05+i*0.62, w:4.2, h:0.5,
        fill:{color:C.codeBg} });
      s.addText([
        { text:h.k, options:{color:"5EEAD4", bold:true} },
        { text:h.v, options:{color:"F59E0B"} },
      ], { x:5.4, y:3.05+i*0.62, w:4.1, h:0.5, valign:"middle", fontSize:10, fontFace:"Consolas", margin:0 });
    });

    s.addText("💡  CORS блокирует только браузер. Postman, curl — не затронуты!", {
      x:5.3, y:4.6, w:4.0, h:0.45, fontSize:10, color:C.amber, margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 4 — Origin = Protocol + Domain + Port
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.bgCard} });
    s.addText("Origin = Protocol + Domain + Port", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // Visual breakdown of URL
    s.addShape(pres.shapes.RECTANGLE, { x:0.4, y:1.0, w:9.2, h:1.05,
      fill:{color:C.bgCard} });

    const parts = [
      { text:"https://", label:"Протокол", col:C.red,    x:0.55, w:1.4 },
      { text:"example.com", label:"Домен",    col:C.teal,  x:2.1,  w:2.1 },
      { text:":3000",       label:"Порт",     col:C.amber, x:4.35, w:1.15 },
      { text:"/api/users",  label:"Путь",     col:C.textMuted, x:5.65, w:1.8 },
    ];
    parts.forEach(p => {
      s.addText(p.text, { x:p.x, y:1.1, w:p.w, h:0.52, align:"center", valign:"middle",
        fontSize:20, bold:true, color:p.col, fontFace:"Consolas", margin:0 });
      s.addText(p.label, { x:p.x, y:1.63, w:p.w, h:0.3, align:"center",
        fontSize:9.5, color:p.col, margin:0 });
    });
    s.addText("← Это часть Origin", { x:7.55, y:1.1, w:1.9, h:0.52, valign:"middle",
      fontSize:10, color:C.textMuted, italic:true, margin:0 });
    s.addText("НЕ часть Origin →", { x:7.55, y:1.63, w:1.9, h:0.3,
      fontSize:9, color:C.textMuted, italic:true, margin:0 });

    // Table of examples
    s.addText("Примеры — когда origins считаются разными:", {
      x:0.4, y:2.25, w:9, h:0.35, fontSize:13, bold:true, color:C.text, margin:0 });

    const rows = [
      ["URL 1", "URL 2", "Причина", "Статус"],
      ["http://localhost:3000", "http://localhost:5000", "Разные порты", "❌ Разные"],
      ["https://example.com",   "http://example.com",   "Разный протокол","❌ Разные"],
      ["https://example.com",   "https://api.example.com","Разный домен","❌ Разные"],
      ["https://example.com",   "https://example.com",   "Всё одинаково","✅ Одинаковые"],
    ];
    s.addTable(rows, {
      x:0.4, y:2.65, w:9.2, h:2.65, margin:4,
      border:{pt:1, color:"334155"},
      fill:{color:C.bgCard},
      colW:[2.5,2.5,2.3,1.9],
    });
    // style header row
    rows[0].forEach((cell, ci) => {
      // can't easily restyle rows in addTable; use overlay approach would be complex
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 5 — Preflight Request Flow (step by step diagram)
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.amber} });
    s.addText("⚡  Preflight запрос — шаг за шагом", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.textDark, fontFace:"Arial Black", margin:0 });

    // Browser box (left)
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.05, w:2.6, h:4.2,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.3} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.05, w:2.6, h:0.45, fill:{color:C.blue} });
    s.addText("🌐  Браузер", { x:0.3, y:1.05, w:2.6, h:0.45, align:"center", valign:"middle",
      fontSize:14, bold:true, color:C.text, margin:0 });

    // Server box (right)
    s.addShape(pres.shapes.RECTANGLE, { x:7.1, y:1.05, w:2.6, h:4.2,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.3} });
    s.addShape(pres.shapes.RECTANGLE, { x:7.1, y:1.05, w:2.6, h:0.45, fill:{color:C.teal} });
    s.addText("⚙️  Сервер", { x:7.1, y:1.05, w:2.6, h:0.45, align:"center", valign:"middle",
      fontSize:14, bold:true, color:C.text, margin:0 });

    // Step arrows and labels
    const steps = [
      { y:1.65, dir:"right", label:"1. OPTIONS /api/products", sub:"Origin: http://localhost:3000\nAccess-Control-Request-Method: POST", col:C.purple },
      { y:2.75, dir:"left",  label:"2. 204 No Content",         sub:"Access-Control-Allow-Origin: *\nAccess-Control-Allow-Methods: POST", col:C.green },
      { y:3.85, dir:"right", label:"3. POST /api/products",     sub:"Content-Type: application/json\n{\"name\":\"Товар\",\"price\":100}", col:C.blue },
      { y:4.75, dir:"left",  label:"4. 201 Created",            sub:"{\"id\":1,\"name\":\"Товар\",\"price\":100}", col:C.amber },
    ];

    steps.forEach(st => {
      // Arrow line
      s.addShape(pres.shapes.LINE, {
        x: st.dir==="right" ? 2.9 : 7.1,
        y: st.y+0.22, w:4.2, h:0,
        line:{color:st.col, width:2.5}
      });
      // Arrow head (small triangle approximated by text)
      s.addText(st.dir==="right" ? "▶" : "◀", {
        x: st.dir==="right" ? 6.75 : 3.05,
        y: st.y+0.1, w:0.3, h:0.3,
        fontSize:10, color:st.col, margin:0 });

      // Label box
      s.addShape(pres.shapes.RECTANGLE, { x:3.15, y:st.y, w:3.7, h:0.55+0.28,
        fill:{color:C.codeBg} });
      s.addText(st.label, { x:3.2, y:st.y+0.03, w:3.6, h:0.3,
        fontSize:11, bold:true, color:st.col, fontFace:"Consolas", margin:0 });
      s.addText(st.sub, { x:3.2, y:st.y+0.35, w:3.6, h:0.45,
        fontSize:8.5, color:C.textMuted, fontFace:"Consolas", margin:0 });
    });

    // Note at bottom
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:5.2, w:9.4, h:0.3,
      fill:{color:"1F3A2E"} });
    s.addText("💡  Preflight нужен только для POST/PUT/DELETE или нестандартных заголовков. GET — обычно без preflight.", {
      x:0.4, y:5.2, w:9.2, h:0.3, valign:"middle", fontSize:9.5, color:C.green, margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 6 — CORS ASP.NET Core Config (code)
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.teal} });
    s.addText("💻  CORS в ASP.NET Core — Program.cs", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // Code block — left
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:0.95, w:5.6, h:4.5,
      fill:{color:C.codeBg} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:0.95, w:5.6, h:0.32, fill:{color:C.codeBg2} });
    s.addText("Program.cs", { x:0.45, y:0.95, w:5.3, h:0.32, valign:"middle",
      fontSize:10, color:C.textMuted, fontFace:"Consolas", margin:0 });

    const codeLines = [
      { t:"builder.Services.", c:C.text },
      { t:"AddCors", c:C.tealLight },
      { t:"(options =>", c:C.text },
      { t:"{", c:C.text },
      { t:"  options.", c:C.text },
      { t:"AddPolicy", c:C.tealLight },
      { t:'("AllowFrontend", policy =>', c:C.text },
      { t:"  {", c:C.text },
      { t:"    policy", c:C.text },
      { t:".WithOrigins", c:C.amber },
      { t:'("http://localhost:3000")', c:"A3E635" },
      { t:"          .AllowAnyMethod()", c:C.tealLight },
      { t:"          .AllowAnyHeader()", c:C.tealLight },
      { t:"          .AllowCredentials();", c:C.tealLight },
      { t:"  });", c:C.text },
      { t:"});", c:C.text },
      { t:"", c:C.text },
      { t:"// Подключаем middleware:", c:"6A9955" },
      { t:"app.UseRouting();", c:C.text },
      { t:'app.UseCors("AllowFrontend");', c:C.amber },
      { t:"app.UseAuthentication();", c:C.text },
      { t:"app.UseAuthorization();", c:C.text },
      { t:"app.MapControllers();", c:C.text },
    ];

    const codeText = codeLines.map(l => ({
      text: l.t + "\n",
      options: { color: l.c, fontFace:"Consolas", fontSize:10.5, breakLine:false }
    }));
    s.addText(codeLines.map(l => ({ text:l.t+"\n", options:{color:l.c} })),
      { x:0.4, y:1.32, w:5.45, h:4.0, fontFace:"Consolas", fontSize:10.5, margin:0 });

    // Right side — annotations
    const notes = [
      { y:1.0, icon:"1️⃣", title:"Регистрируем политику", desc:'AddCors() регистрирует CORS в DI контейнере. Политика "AllowFrontend" — это имя, по которому мы её используем.', col:C.teal },
      { y:2.6, icon:"2️⃣", title:"Конфигурируем правила",  desc:"WithOrigins — разрешённые домены.\nAllowCredentials — для JWT токенов.", col:C.amber },
      { y:4.0, icon:"3️⃣", title:"Подключаем middleware", desc:"UseCors() — ОБЯЗАТЕЛЬНО!\nБез него политика не работает.", col:C.red },
    ];

    notes.forEach(n => {
      s.addShape(pres.shapes.RECTANGLE, { x:6.15, y:n.y, w:3.65, h:1.25,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.25} });
      s.addShape(pres.shapes.RECTANGLE, { x:6.15, y:n.y, w:0.06, h:1.25, fill:{color:n.col} });
      s.addText(n.icon + "  " + n.title, { x:6.3, y:n.y+0.08, w:3.35, h:0.35,
        fontSize:11.5, bold:true, color:n.col, margin:0 });
      s.addText(n.desc, { x:6.3, y:n.y+0.48, w:3.35, h:0.7,
        fontSize:10, color:C.textMuted, margin:0 });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 7 — Dev vs Production CORS
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.bgCard} });
    s.addText("🔧  Development vs 🚀 Production CORS", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:22, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // DEV column
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:4.4,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.25} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:0.42, fill:{color:C.blue} });
    s.addText("🔧  DEVELOPMENT", { x:0.3, y:1.0, w:4.5, h:0.42, align:"center", valign:"middle",
      fontSize:14, bold:true, color:C.text, margin:0 });

    s.addShape(pres.shapes.RECTANGLE, { x:0.4, y:1.52, w:4.3, h:2.5, fill:{color:C.codeBg} });
    s.addText(
`options.AddPolicy("Dev",
  policy =>
  {
    policy
      .AllowAnyOrigin()
      .AllowAnyMethod()
      .AllowAnyHeader();
    // ⚠️ AllowAnyOrigin +
    // AllowCredentials = ОШИБКА!
  });`, {
      x:0.5, y:1.58, w:4.1, h:2.38,
      fontFace:"Consolas", fontSize:10.5, color:C.text, margin:0 });

    const devPros = ["✅ Просто и быстро", "✅ Нет ошибок при разработке", "⚠️ НЕ для production!"];
    devPros.forEach((p, i) => {
      s.addText(p, { x:0.45, y:4.12+i*0.36, w:4.2, h:0.33,
        fontSize:11, color: p.includes("⚠️") ? C.amber : C.green, margin:0 });
    });

    // PROD column
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:4.4,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.25} });
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:0.42, fill:{color:C.teal} });
    s.addText("🚀  PRODUCTION", { x:5.2, y:1.0, w:4.5, h:0.42, align:"center", valign:"middle",
      fontSize:14, bold:true, color:C.text, margin:0 });

    s.addShape(pres.shapes.RECTANGLE, { x:5.3, y:1.52, w:4.3, h:2.5, fill:{color:C.codeBg} });
    s.addText(
`options.AddPolicy("Prod",
  policy =>
  {
    policy
      .WithOrigins(
        "https://myshop.com",
        "https://www.myshop.com")
      .WithMethods("GET","POST",
                  "PUT","DELETE")
      .AllowCredentials();
  });`, {
      x:5.4, y:1.58, w:4.1, h:2.38,
      fontFace:"Consolas", fontSize:10.5, color:C.text, margin:0 });

    const prodPros = ["✅ Только нужные домены", "✅ Защита от атак", "✅ Можно AllowCredentials()"];
    prodPros.forEach((p, i) => {
      s.addText(p, { x:5.35, y:4.12+i*0.36, w:4.2, h:0.33,
        fontSize:11, color:C.green, margin:0 });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 8 — CORS Errors & Solutions
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.red} });
    s.addText("🚨  Частые CORS ошибки и решения", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    const errors = [
      {
        title: "❌ Access to XMLHttpRequest blocked by CORS policy",
        code:  `fetch('http://localhost:5000/api/products')
// ERR: has been blocked by CORS policy: No 'Access-Control-Allow-Origin'`,
        fix:   `// Добавьте домен в WithOrigins():
policy.WithOrigins("http://localhost:3000")`,
        col: C.red,
      },
      {
        title: "❌ CORS policy: Credentials flag is 'true'",
        code:  `fetch('/api/data', { credentials: 'include' })
// ERR: Cannot use wildcard * with credentials`,
        fix:   `// AllowAnyOrigin() + AllowCredentials() = НЕЛЬЗЯ!
policy.WithOrigins("http://localhost:3000")
      .AllowCredentials(); // ✅`,
        col: C.amber,
      },
      {
        title: "❌ Method PUT not allowed by CORS",
        code:  `// Политика разрешает только GET, POST
// Ты пытаешься сделать PUT запрос`,
        fix:   `policy.WithMethods("GET","POST","PUT","DELETE","PATCH")`,
        col: C.purple,
      },
    ];

    errors.forEach((err, i) => {
      const y = 1.0 + i * 1.5;
      s.addShape(pres.shapes.RECTANGLE, { x:0.3, y, w:9.4, h:1.38,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.3} });
      s.addShape(pres.shapes.RECTANGLE, { x:0.3, y, w:0.06, h:1.38, fill:{color:err.col} });

      s.addText(err.title, { x:0.5, y:y+0.07, w:9.0, h:0.28,
        fontSize:11, bold:true, color:err.col, fontFace:"Consolas", margin:0 });

      // Error code
      s.addShape(pres.shapes.RECTANGLE, { x:0.5, y:y+0.38, w:4.3, h:0.7, fill:{color:C.codeBg} });
      s.addText(err.code, { x:0.6, y:y+0.38, w:4.1, h:0.7, valign:"middle",
        fontSize:9.5, color:"FF6B6B", fontFace:"Consolas", margin:0 });

      // Arrow
      s.addText("→  Решение:", { x:4.95, y:y+0.53, w:1.3, h:0.35,
        fontSize:11, bold:true, color:C.green, margin:0 });

      // Fix code
      s.addShape(pres.shapes.RECTANGLE, { x:6.15, y:y+0.38, w:3.55, h:0.7, fill:{color:C.codeBg} });
      s.addText(err.fix, { x:6.25, y:y+0.38, w:3.4, h:0.7, valign:"middle",
        fontSize:9.5, color:C.green, fontFace:"Consolas", margin:0 });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 9 — Why API Versioning?
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.amber} });
    s.addText("📦  Зачем нужно API Версионирование?", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:22, bold:true, color:C.textDark, fontFace:"Arial Black", margin:0 });

    // Scenario boxes
    const scenario = [
      { num:"1", title:"Выпустили v1", code:`GET /api/products
→ [{"id":1,"name":"iPhone","price":89900}]`, sub:"50 клиентов используют этот формат", col:C.green, y:1.05 },
      { num:"2", title:"Нужно изменить",code:`// Поля переименованы:
→ [{"productId":1,"title":"iPhone","cost":89900}]`, sub:"Прямое изменение v1 сломает 50 клиентов!", col:C.red, y:2.45 },
      { num:"3", title:"Решение — v2!", code:`GET /api/v1/products → старый формат ✅
GET /api/v2/products → новый формат ✅`, sub:"Старые клиенты — работают. Новые — обновляются.", col:C.teal, y:3.85 },
    ];

    scenario.forEach(sc => {
      s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:sc.y, w:9.4, h:1.18,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.25} });
      s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:sc.y, w:0.55, h:1.18, fill:{color:sc.col} });
      s.addText(sc.num, { x:0.3, y:sc.y+0.35, w:0.55, h:0.48, align:"center",
        fontSize:22, bold:true, color:C.text, margin:0 });
      s.addText(sc.title, { x:0.95, y:sc.y+0.08, w:2.6, h:0.38,
        fontSize:14, bold:true, color:sc.col, margin:0 });
      s.addShape(pres.shapes.RECTANGLE, { x:0.95, y:sc.y+0.48, w:5.9, h:0.56,
        fill:{color:C.codeBg} });
      s.addText(sc.code, { x:1.05, y:sc.y+0.48, w:5.7, h:0.56, valign:"middle",
        fontSize:10.5, color:C.text, fontFace:"Consolas", margin:0 });
      s.addText(sc.sub, { x:7.0, y:sc.y+0.43, w:2.5, h:0.6,
        fontSize:10.5, color:sc.col, italic:true, margin:0 });
    });

    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:5.2, w:9.4, h:0.28,
      fill:{color:"1E3A1E"} });
    s.addText("✅  Versioning = эволюция API без поломки старых клиентов", {
      x:0.5, y:5.2, w:9.0, h:0.28, valign:"middle", fontSize:11, bold:true, color:C.green, margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 10 — 3 ways of versioning
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.bgCard} });
    s.addText("3 способа версионирования — сравнение", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:22, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    const methods = [
      {
        num:"1", title:"URL Версионирование",
        tag:"⭐ РЕКОМЕНДУЕТСЯ",
        code:"/api/v1/products\n/api/v2/products",
        pros:["✅ Явно и понятно","✅ Легко тестировать","✅ Кешируется CDN"],
        cons:[],
        col: C.teal,
      },
      {
        num:"2", title:"Header Версионирование",
        tag:"",
        code:"GET /api/products\nX-Api-Version: 2",
        pros:["✅ Чистые URL"],
        cons:["❌ Сложнее тестировать","❌ Не кешируется"],
        col: C.blue,
      },
      {
        num:"3", title:"Query Parameter",
        tag:"",
        code:"/api/products?api-version=1\n/api/products?api-version=2",
        pros:["✅ Простая реализация","✅ Легко тестировать"],
        cons:["❌ Загрязняет URL"],
        col: C.purple,
      },
    ];

    methods.forEach((m, i) => {
      const x = 0.25 + i * 3.25;
      s.addShape(pres.shapes.RECTANGLE, { x, y:1.0, w:3.0, h:4.4,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.3} });
      s.addShape(pres.shapes.RECTANGLE, { x, y:1.0, w:3.0, h:0.45, fill:{color:m.col} });
      s.addText(m.num, { x:x+0.1, y:1.0, w:0.4, h:0.45, align:"center", valign:"middle",
        fontSize:16, bold:true, color:C.text, margin:0 });
      s.addText(m.title, { x:x+0.5, y:1.0, w:2.4, h:0.45, valign:"middle",
        fontSize:12, bold:true, color:C.text, margin:0 });

      if (m.tag) {
        s.addShape(pres.shapes.RECTANGLE, { x:x+0.2, y:1.52, w:2.6, h:0.3,
          fill:{color:"1F3A1F"} });
        s.addText(m.tag, { x:x+0.2, y:1.52, w:2.6, h:0.3, align:"center", valign:"middle",
          fontSize:10, bold:true, color:C.green, margin:0 });
      }

      s.addShape(pres.shapes.RECTANGLE, { x:x+0.1, y:1.9, w:2.8, h:0.75, fill:{color:C.codeBg} });
      s.addText(m.code, { x:x+0.15, y:1.9, w:2.7, h:0.75, valign:"middle",
        fontSize:9.5, color:C.text, fontFace:"Consolas", margin:0 });

      // Pros
      m.pros.forEach((p, pi) => {
        s.addText(p, { x:x+0.15, y:2.8+pi*0.38, w:2.7, h:0.35,
          fontSize:10.5, color:C.green, margin:0 });
      });
      // Cons
      m.cons.forEach((c, ci) => {
        s.addText(c, { x:x+0.15, y:2.8+(m.pros.length+ci)*0.38, w:2.7, h:0.35,
          fontSize:10.5, color:C.red, margin:0 });
      });
    });

    // ASP.NET Core config note
    s.addShape(pres.shapes.RECTANGLE, { x:0.25, y:5.15, w:9.5, h:0.32, fill:{color:C.bgCard} });
    s.addText("💡  В ASP.NET Core: ApiVersionReader.Combine(url, header, query) — поддержка всех трёх одновременно!", {
      x:0.4, y:5.15, w:9.2, h:0.32, valign:"middle", fontSize:10.5, color:C.amber, margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 11 — URL Versioning Code (deep)
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.teal} });
    s.addText("💻  Реализация URL версионирования", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // Step 1 box
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:1.1,
      fill:{color:C.bgCard} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:0.06, h:1.1, fill:{color:C.amber} });
    s.addText("Шаг 1: Установка пакета", { x:0.5, y:1.02, w:4.1, h:0.32,
      fontSize:12, bold:true, color:C.amber, margin:0 });
    s.addShape(pres.shapes.RECTANGLE, { x:0.5, y:1.36, w:4.1, h:0.62, fill:{color:C.codeBg} });
    s.addText("dotnet add package Asp.Versioning.Mvc\ndotnet add package Asp.Versioning.Mvc.ApiExplorer", {
      x:0.6, y:1.38, w:3.95, h:0.58, fontSize:10, color:C.green, fontFace:"Consolas", margin:0 });

    // Step 2 box
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:1.1,
      fill:{color:C.bgCard} });
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:0.06, h:1.1, fill:{color:C.amber} });
    s.addText("Шаг 2: Program.cs конфигурация", { x:5.4, y:1.02, w:4.1, h:0.32,
      fontSize:12, bold:true, color:C.amber, margin:0 });
    s.addShape(pres.shapes.RECTANGLE, { x:5.4, y:1.36, w:4.1, h:0.62, fill:{color:C.codeBg} });
    s.addText(`builder.Services.AddApiVersioning(o => {
  o.DefaultApiVersion = new ApiVersion(1, 0);
  o.AssumeDefaultVersionWhenUnspecified = true;
  o.ApiVersionReader = new UrlSegmentApiVersionReader(); });`, {
      x:5.5, y:1.36, w:3.95, h:0.62, fontSize:9.5, color:C.text, fontFace:"Consolas", margin:0 });

    // Step 3 — two controllers V1 and V2
    s.addText("Шаг 3: Контроллеры для каждой версии", { x:0.3, y:2.22, w:9, h:0.32,
      fontSize:13, bold:true, color:C.text, margin:0 });

    // V1 controller
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:2.6, w:4.55, h:2.75, fill:{color:C.codeBg} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:2.6, w:4.55, h:0.3, fill:{color:C.codeBg2} });
    s.addText("Controllers/V1/ProductsController.cs", { x:0.4, y:2.6, w:4.35, h:0.3, valign:"middle",
      fontSize:8.5, color:C.tealLight, fontFace:"Consolas", margin:0 });
    s.addText(
`[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/products")]
public class ProductsV1Controller
                     : ControllerBase {
  [HttpGet]
  public IActionResult GetAll() {
    return Ok(new[] {
      new { id=1, name="iPhone",
            inStock=true }   // bool
    });
  }
}`, {
      x:0.4, y:2.95, w:4.3, h:2.35, fontSize:10, color:C.text, fontFace:"Consolas", margin:0 });

    // V2 controller
    s.addShape(pres.shapes.RECTANGLE, { x:5.15, y:2.6, w:4.55, h:2.75, fill:{color:C.codeBg} });
    s.addShape(pres.shapes.RECTANGLE, { x:5.15, y:2.6, w:4.55, h:0.3, fill:{color:C.codeBg2} });
    s.addText("Controllers/V2/ProductsController.cs", { x:5.25, y:2.6, w:4.35, h:0.3, valign:"middle",
      fontSize:8.5, color:C.amberLight, fontFace:"Consolas", margin:0 });
    s.addText(
`[ApiController]
[ApiVersion("2.0")]
[Route("api/v{version:apiVersion}/products")]
public class ProductsV2Controller
                     : ControllerBase {
  [HttpGet]
  public IActionResult GetAll() {
    return Ok(new {
      version = "2.0",
      totalCount = 1,
      data = new[] {
        new { id=1, name="iPhone",
              stock=15, category="Mobile" }
      }
    });
  }
}`, {
      x:5.25, y:2.95, w:4.35, h:2.35, fontSize:9.5, color:C.text, fontFace:"Consolas", margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 12 — V1 vs V2 response comparison
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.bgCard} });
    s.addText("📊  Сравнение ответов: v1 vs v2", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // V1 box
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:4.4,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.3} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:0.45, fill:{color:"334155"} });
    s.addText("GET /api/v1/products", { x:0.4, y:1.0, w:4.3, h:0.45, valign:"middle",
      fontSize:13, bold:true, color:C.tealLight, fontFace:"Consolas", margin:0 });

    s.addShape(pres.shapes.RECTANGLE, { x:0.4, y:1.52, w:4.3, h:2.78, fill:{color:C.codeBg} });
    s.addText(
`// HTTP 200 OK
[
  {
    "id": 1,
    "name": "iPhone 15",
    "price": 89900,
    "inStock": true
  },
  {
    "id": 2,
    "name": "MacBook Pro",
    "price": 199900,
    "inStock": false
  }
]`, {
      x:0.5, y:1.55, w:4.1, h:2.72, fontSize:10.5, color:C.text, fontFace:"Consolas", margin:0 });

    const v1notes = ["✅ Простой массив", "✅ Старый формат поддерживается", "⚠️  Нет пагинации", "⚠️  Нет метаданных"];
    v1notes.forEach((n, i) => {
      s.addText(n, { x:0.45, y:4.4+i*0.22, w:4.2, h:0.22,
        fontSize:9.5, color: n.includes("⚠️") ? C.amber : C.green, margin:0 });
    });

    // V2 box
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:4.4,
      fill:{color:C.bgCard},
      shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.3} });
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:0.45, fill:{color:"1C3244"} });
    s.addText("GET /api/v2/products", { x:5.3, y:1.0, w:4.3, h:0.45, valign:"middle",
      fontSize:13, bold:true, color:C.amberLight, fontFace:"Consolas", margin:0 });

    s.addShape(pres.shapes.RECTANGLE, { x:5.3, y:1.52, w:4.3, h:2.78, fill:{color:C.codeBg} });
    s.addText(
`// HTTP 200 OK
{
  "version": "2.0",
  "timestamp": "2025-01-15T10:00:00Z",
  "totalCount": 2,
  "data": [
    {
      "id": 1,
      "name": "iPhone 15",
      "price": 89900,
      "stock": 15,
      "category": "Mobile"
    }
  ]
}`, {
      x:5.4, y:1.55, w:4.1, h:2.72, fontSize:10.5, color:C.text, fontFace:"Consolas", margin:0 });

    const v2notes = ["✅ Метаданные (version, timestamp)", "✅ Точное количество (stock=15)", "✅ Новые поля (category)", "✅ Расширяемый формат"];
    v2notes.forEach((n, i) => {
      s.addText(n, { x:5.35, y:4.4+i*0.22, w:4.2, h:0.22,
        fontSize:9.5, color:C.green, margin:0 });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 13 — API Lifecycle
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.purple} });
    s.addText("🔄  Жизненный цикл версии API", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    const stages = [
      { num:"1", title:"Active",      sub:"Актуальная версия",  desc:"Клиенты активно используют.\nДокументируется, поддерживается.", col:C.green,  x:0.25 },
      { num:"2", title:"Deprecated",  sub:"Устаревшая",         desc:"Работает, но помечена.\nОтправляем headers предупреждения.", col:C.amber,  x:2.75 },
      { num:"3", title:"Sunset",      sub:"Дата удаления",      desc:"Последний день работы.\nКлиентам нужно мигрировать.", col:C.red,    x:5.25 },
      { num:"4", title:"Removed",     sub:"Удалена",            desc:"Возвращает 410 Gone.\nБольше не обслуживается.", col:"6B7280",  x:7.75 },
    ];

    // Arrows between stages
    [0,1,2].forEach(i => {
      s.addShape(pres.shapes.LINE, { x:2.4+i*2.5, y:2.3, w:1.1, h:0,
        line:{color:C.textMuted, width:2} });
      s.addText("→", { x:2.7+i*2.5, y:2.15, w:0.5, h:0.3,
        fontSize:14, color:C.textMuted, margin:0 });
    });

    stages.forEach(st => {
      s.addShape(pres.shapes.RECTANGLE, { x:st.x, y:1.15, w:2.3, h:2.55,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.3} });
      s.addShape(pres.shapes.RECTANGLE, { x:st.x, y:1.15, w:2.3, h:0.42, fill:{color:st.col} });
      s.addText(st.num, { x:st.x, y:1.15, w:0.42, h:0.42, align:"center", valign:"middle",
        fontSize:16, bold:true, color:C.text, margin:0 });
      s.addText(st.title, { x:st.x+0.42, y:1.15, w:1.8, h:0.42, valign:"middle",
        fontSize:14, bold:true, color:C.text, margin:0 });
      s.addText(st.sub, { x:st.x+0.1, y:1.65, w:2.1, h:0.32,
        fontSize:10.5, color:st.col, bold:true, margin:0 });
      s.addText(st.desc, { x:st.x+0.1, y:1.98, w:2.1, h:0.62,
        fontSize:10, color:C.textMuted, margin:0 });
    });

    // Code example — deprecated headers
    s.addText("Код для Deprecated версии:", { x:0.3, y:3.88, w:5, h:0.3,
      fontSize:12, bold:true, color:C.text, margin:0 });

    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:4.22, w:5.8, h:1.2, fill:{color:C.codeBg} });
    s.addText(
`[ApiVersion("1.0", Deprecated = true)]
// В методе:
Response.Headers.Append("Deprecation", "true");
Response.Headers.Append("Sunset", "2025-12-31");
Response.Headers.Append("Link", "</api/v2/products>; rel=next");`, {
      x:0.4, y:4.24, w:5.6, h:1.16, fontSize:10.5, color:C.text, fontFace:"Consolas", margin:0 });

    // Timeline rule
    s.addShape(pres.shapes.RECTANGLE, { x:6.3, y:3.88, w:3.5, h:1.55, fill:{color:C.bgCard} });
    s.addShape(pres.shapes.RECTANGLE, { x:6.3, y:3.88, w:0.06, h:1.55, fill:{color:C.amber} });
    s.addText("📅  Правило:", { x:6.5, y:3.92, w:3.1, h:0.3,
      fontSize:12, bold:true, color:C.amber, margin:0 });
    s.addText("Объявляй Deprecated\nминимум за 6 месяцев\nдо удаления.\nДай клиентам время\nна миграцию!", {
      x:6.5, y:4.25, w:3.0, h:1.1, fontSize:10.5, color:C.textMuted, margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 14 — Combined: CORS + Versioning Program.cs
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:"1E293B"} });
    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.12, h:0.85, fill:{color:C.teal} });
    s.addText("🔗  Всё вместе: CORS + Versioning в Program.cs", { x:0.3, y:0, w:9, h:0.85, valign:"middle",
      fontSize:20, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    // Big code block
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:5.7, h:4.4,
      fill:{color:C.codeBg} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:5.7, h:0.3, fill:{color:C.codeBg2} });
    s.addText("Program.cs — финальная версия", { x:0.45, y:1.0, w:5.5, h:0.3, valign:"middle",
      fontSize:9, color:C.tealLight, fontFace:"Consolas", margin:0 });

    s.addText(
`// 1. CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("Dev", p =>
        p.AllowAnyOrigin().AllowAnyMethod()
         .AllowAnyHeader());

    options.AddPolicy("Prod", p => p
        .WithOrigins("https://myshop.com")
        .WithMethods("GET","POST","PUT","DELETE")
        .AllowCredentials());
});

// 2. API Versioning
builder.Services.AddApiVersioning(o =>
{
    o.DefaultApiVersion = new ApiVersion(1, 0);
    o.AssumeDefaultVersionWhenUnspecified = true;
    o.ReportApiVersions = true;
    o.ApiVersionReader = ApiVersionReader.Combine(
        new UrlSegmentApiVersionReader(),
        new HeaderApiVersionReader("X-Api-Version"),
        new QueryStringApiVersionReader("api-version"));
}).AddApiExplorer(o =>
{
    o.GroupNameFormat = "'v'VVV";
    o.SubstituteApiVersionInUrl = true;
});

// 3. Pipeline (ПОРЯДОК ВАЖЕН!)
app.UseRouting();
app.UseCors(isDev ? "Dev" : "Prod");  // ← сначала CORS
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();`, {
      x:0.4, y:1.35, w:5.5, h:4.0, fontSize:9.8, color:C.text, fontFace:"Consolas", margin:0 });

    // Right side annotations
    const ann = [
      { y:1.05, title:"① CORS политики",     desc:"Dev — для локальной разработки.\nProd — строго: только наш домен.", col:C.teal },
      { y:2.25, title:"② Versioning",         desc:"Комбинируем URL + Header + Query.\nКлиент выбирает удобный способ.", col:C.amber },
      { y:3.55, title:"③ Порядок middleware", desc:"CORS обязательно ПОСЛЕ UseRouting()\nи ДО UseAuthentication()!", col:C.red },
      { y:4.65, title:"④ Условный выбор",     desc:"isDev ? 'Dev' : 'Prod'\nАвтоматически по окружению.", col:C.purple },
    ];
    ann.forEach(a => {
      s.addShape(pres.shapes.RECTANGLE, { x:6.2, y:a.y, w:3.65, h:1.0,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.25} });
      s.addShape(pres.shapes.RECTANGLE, { x:6.2, y:a.y, w:0.06, h:1.0, fill:{color:a.col} });
      s.addText(a.title, { x:6.35, y:a.y+0.06, w:3.35, h:0.3,
        fontSize:12, bold:true, color:a.col, margin:0 });
      s.addText(a.desc, { x:6.35, y:a.y+0.4, w:3.35, h:0.55,
        fontSize:10, color:C.textMuted, margin:0 });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 15 — Integration Tests
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:C.green} });
    s.addText("🧪  Integration тесты: CORS + Versioning", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:22, bold:true, color:C.textDark, fontFace:"Arial Black", margin:0 });

    // Left — CORS test
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:4.4, fill:{color:C.codeBg} });
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:1.0, w:4.5, h:0.32, fill:{color:C.codeBg2} });
    s.addText("CorsTests.cs", { x:0.45, y:1.0, w:4.3, h:0.32, valign:"middle",
      fontSize:9, color:C.tealLight, fontFace:"Consolas", margin:0 });
    s.addText(
`[Fact]
public async Task CORS_AllowedOrigin_OK()
{
    _client.DefaultRequestHeaders
        .Add("Origin","https://myshop.com");
    var res = await _client
        .GetAsync("/api/v1/products");

    // Заголовок должен присутствовать
    res.Headers
      .TryGetValues(
        "Access-Control-Allow-Origin",
        out var vals);
    vals.First()
      .Should().Be("https://myshop.com");
}

[Fact]
public async Task CORS_BlockedOrigin()
{
    _client.DefaultRequestHeaders
        .Add("Origin","https://evil.com");
    var res = await _client
        .GetAsync("/api/v1/products");

    // Заголовка НЕ должно быть
    res.Headers
      .Contains("Access-Control-Allow-Origin")
      .Should().BeFalse();
}`, {
      x:0.4, y:1.37, w:4.3, h:4.0, fontSize:9.5, color:C.text, fontFace:"Consolas", margin:0 });

    // Right — Versioning test
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:4.4, fill:{color:C.codeBg} });
    s.addShape(pres.shapes.RECTANGLE, { x:5.2, y:1.0, w:4.5, h:0.32, fill:{color:C.codeBg2} });
    s.addText("VersioningTests.cs", { x:5.35, y:1.0, w:4.3, h:0.32, valign:"middle",
      fontSize:9, color:C.amberLight, fontFace:"Consolas", margin:0 });
    s.addText(
`[Fact]
public async Task V1_Returns_OldFormat()
{
    var res = await _client
        .GetAsync("/api/v1/products");
    var body = await res.Content
        .ReadFromJsonAsync<JsonElement>();

    // V1 имеет поле inStock (bool)
    body[0].TryGetProperty(
        "inStock", out _
    ).Should().BeTrue();
}

[Fact]
public async Task V2_Returns_NewFormat()
{
    var res = await _client
        .GetAsync("/api/v2/products");
    var body = await res.Content
        .ReadFromJsonAsync<JsonElement>();

    // V2 имеет обёрточный объект
    body.TryGetProperty(
        "totalCount", out _
    ).Should().BeTrue();
}`, {
      x:5.3, y:1.37, w:4.3, h:4.0, fontSize:9.5, color:C.text, fontFace:"Consolas", margin:0 });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 16 — Best Practices Cheatsheet
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.85, fill:{color:"1E293B"} });
    s.addText("📋  Лучшие практики — Чит-лист", { x:0.4, y:0, w:9, h:0.85, valign:"middle",
      fontSize:24, bold:true, color:C.text, fontFace:"Arial Black", margin:0 });

    const sections = [
      {
        title:"🔐 CORS", col:C.teal, x:0.3, y:1.0, w:4.5, h:4.4,
        items:[
          { icon:"✅", text:'Используй WithOrigins("url") вместо AllowAnyOrigin() в prod' },
          { icon:"✅", text:"Добавляй AllowCredentials() только если нужны куки/JWT" },
          { icon:"✅", text:"UseCors() должен быть ПОСЛЕ UseRouting()" },
          { icon:"✅", text:"Читай origins из appsettings.json, не хардкоди" },
          { icon:"❌", text:'AllowAnyOrigin() + AllowCredentials() = исключение!' },
          { icon:"❌", text:"Не забывай X-Api-Version в AllowedHeaders если нужен header versioning" },
          { icon:"💡", text:"SetPreflightMaxAge(1h) — кеширует preflight, ускоряет запросы" },
        ]
      },
      {
        title:"📦 Versioning", col:C.amber, x:5.2, y:1.0, w:4.5, h:4.4,
        items:[
          { icon:"✅", text:"URL версионирование — самый популярный и понятный подход" },
          { icon:"✅", text:"Объявляй Deprecated минимум за 6 месяцев до удаления" },
          { icon:"✅", text:"Отправляй Deprecation + Sunset заголовки клиентам" },
          { icon:"✅", text:"Разные DTO для разных версий — держи их изолированными" },
          { icon:"✅", text:"Swagger: отдельная документация для каждой версии" },
          { icon:"❌", text:"Не меняй v1 API — создай v2, если нужны breaking changes" },
          { icon:"💡", text:"Поддерживай не больше 2-3 версий одновременно" },
        ]
      },
    ];

    sections.forEach(sec => {
      s.addShape(pres.shapes.RECTANGLE, { x:sec.x, y:sec.y, w:sec.w, h:sec.h,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:8,offset:3,angle:135,color:"000000",opacity:0.25} });
      s.addShape(pres.shapes.RECTANGLE, { x:sec.x, y:sec.y, w:sec.w, h:0.4, fill:{color:sec.col} });
      s.addText(sec.title, { x:sec.x+0.1, y:sec.y, w:sec.w-0.2, h:0.4, valign:"middle",
        fontSize:14, bold:true, color:C.text, margin:0 });

      sec.items.forEach((item, i) => {
        const textColor = item.icon === "✅" ? C.green
                        : item.icon === "❌" ? C.red
                        : C.amber;
        s.addText(item.icon + "  " + item.text, {
          x:sec.x+0.12, y:sec.y+0.52+i*0.54, w:sec.w-0.2, h:0.5,
          fontSize:10.5, color:textColor, margin:0 });
        if (i < sec.items.length - 1) {
          s.addShape(pres.shapes.LINE, { x:sec.x+0.12, y:sec.y+1.0+i*0.54, w:sec.w-0.3, h:0,
            line:{color:"334155", width:0.75} });
        }
      });
    });
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SLIDE 17 — Summary / Conclusion
  // ════════════════════════════════════════════════════════════════════════════
  {
    const s = pres.addSlide();
    s.background = { color: C.bg };

    // Full dark overlay with teal accent
    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:5.625, fill:{color:C.bg} });
    s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.15, h:5.625, fill:{color:C.teal} });
    s.addShape(pres.shapes.RECTANGLE, { x:9.85, y:0, w:0.15, h:5.625, fill:{color:C.amber} });

    s.addText("🎯", { x:4.6, y:0.25, w:0.8, h:0.7, fontSize:40, align:"center", margin:0 });
    s.addText("Итоги", { x:0.5, y:0.95, w:9, h:0.65,
      fontSize:36, bold:true, color:C.text, fontFace:"Arial Black", align:"center", margin:0 });

    const summary = [
      { icon:"🔐", title:"CORS",                  points:["Same-Origin Policy — браузер блокирует чужие домены","AddCors() + UseCors() — ОБА обязательны","Dev: AllowAnyOrigin  |  Prod: WithOrigins(...)"], col:C.teal },
      { icon:"⚡", title:"Preflight",              points:["OPTIONS запрос перед POST/PUT/DELETE","Сервер отвечает Access-Control-Allow-* заголовками","Браузер — единственный, кто проверяет CORS"], col:C.blue },
      { icon:"📦", title:"API Versioning",         points:["Версионирование = эволюция без поломки","v{version:apiVersion} в Route + [ApiVersion]","URL версионирование — рекомендуется"], col:C.amber },
      { icon:"🔄", title:"Lifecycle",              points:["Active → Deprecated → Sunset → Removed","6+ месяцев предупреждения перед удалением","Deprecated заголовки клиентам"], col:C.purple },
    ];

    summary.forEach((item, i) => {
      const x = i < 2 ? 0.4 : 5.2;
      const y = i < 2 ? 1.75 + i * 1.7 : 1.75 + (i-2) * 1.7;

      s.addShape(pres.shapes.RECTANGLE, { x, y, w:4.5, h:1.52,
        fill:{color:C.bgCard},
        shadow:{type:"outer",blur:6,offset:2,angle:135,color:"000000",opacity:0.3} });
      s.addShape(pres.shapes.RECTANGLE, { x, y, w:0.55, h:1.52, fill:{color:item.col} });
      s.addText(item.icon, { x, y:y+0.45, w:0.55, h:0.6, align:"center",
        fontSize:22, margin:0 });
      s.addText(item.title, { x:x+0.65, y:y+0.06, w:3.7, h:0.32,
        fontSize:13, bold:true, color:item.col, margin:0 });
      item.points.forEach((p, pi) => {
        s.addText("• " + p, { x:x+0.65, y:y+0.42+pi*0.35, w:3.7, h:0.33,
          fontSize:10, color:C.textMuted, margin:0 });
      });
    });
  }

  // Write output
  await pres.writeFile({ fileName: "/mnt/user-data/outputs/Advanced_API_Concepts.pptx" });
  console.log("Done!");
}

build().catch(e => { console.error(e); process.exit(1); });