(function () {
  const W = 1200;
  const H = 630;
  const PADDING = 80;
  const BASE_TITLE_SIZE = 56;
  const AUTHOR_SIZE = 24;
  const SUBTITLE_SIZE = 22;
  const DATE_SIZE = 18;
  const ACCENT_BAR_HEIGHT = 6;
  const LOGO_SIZE = 48;
  const BEAR_FACE_BOTTOM_OFFSET = 44;

  var FONT_SERIF = "Georgia, \"Songti SC\", \"SimSun\", \"NSimSun\", serif";
  var FONT_SANS = "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", \"Hiragino Sans GB\", sans-serif";
  var FONT_CLARITAS = "'Inter', Verdana, system-ui, sans-serif";

  const themeStyles = {
    classic: `
      .bg { fill: #ffffff; }
      .accent-bar { display: none; }
      .title { fill: #333333; font-family: ` + FONT_SERIF + `; font-weight: 600; }
      .author { fill: #999999; font-family: ` + FONT_SERIF + `; }
      .subtitle { fill: #666666; font-family: ` + FONT_SERIF + `; }
      .date { fill: #999999; font-family: ` + FONT_SERIF + `; }
    `,
    dark: `
      .bg { fill: #1a1a1a; }
      .accent-bar { display: none; }
      .title { fill: #eeeeee; font-family: ` + FONT_SANS + `; font-weight: 600; }
      .author { fill: #aaaaaa; font-family: ` + FONT_SANS + `; }
      .subtitle { fill: #cccccc; font-family: ` + FONT_SANS + `; }
      .date { fill: #888888; font-family: ` + FONT_SANS + `; }
    `,
    warm: `
      .bg { fill: #faf4ed; }
      .accent-bar { display: none; }
      .title { fill: #573d2a; font-family: ` + FONT_SERIF + `; font-weight: 600; }
      .author { fill: #8b7355; font-family: ` + FONT_SERIF + `; }
      .subtitle { fill: #6b5344; font-family: ` + FONT_SERIF + `; }
      .date { fill: #8b7355; font-family: ` + FONT_SERIF + `; }
    `,
    accent: `
      .bg { fill: #ffffff; }
      .accent-bar { fill: #e8505b; display: block; }
      .title { fill: #333333; font-family: ` + FONT_SANS + `; font-weight: 600; }
      .author { fill: #999999; font-family: ` + FONT_SANS + `; }
      .subtitle { fill: #555555; font-family: ` + FONT_SANS + `; }
      .date { fill: #999999; font-family: ` + FONT_SANS + `; }
    `,
    bear: `
      .bg { fill: #ffffff; }
      .accent-bar { display: none; }
      .bear-face { fill: #333333; font-size: 48px; font-family: ` + FONT_SANS + `; }
      .title { fill: #333333; font-family: ` + FONT_SERIF + `; font-weight: 600; }
      .author { fill: #999999; font-family: ` + FONT_SERIF + `; }
      .subtitle { fill: #666666; font-family: ` + FONT_SERIF + `; }
      .date { fill: #999999; font-family: ` + FONT_SERIF + `; }
    `,
    claritas: `
      .bg { fill: #ffffff; }
      .accent-bar { display: none; }
      .bear-face { fill: black; font-size: 48px; font-family: ` + FONT_CLARITAS + `; }
      .title { fill: black; font-family: ` + FONT_CLARITAS + `; font-weight: 900; font-style: italic; text-transform: uppercase; }
      .author { fill: rgba(0,0,0,0.7); font-family: ` + FONT_CLARITAS + `; }
      .subtitle { fill: rgba(0,0,0,0.8); font-family: ` + FONT_CLARITAS + `; }
      .date { fill: rgba(0,0,0,0.6); font-family: ` + FONT_CLARITAS + `; }
    `,
    "claritas-dark": `
      .bg { fill: rgb(23, 23, 23); }
      .accent-bar { display: none; }
      .bear-face { fill: white; font-size: 48px; font-family: ` + FONT_CLARITAS + `; }
      .title { fill: white; font-family: ` + FONT_CLARITAS + `; font-weight: 900; font-style: italic; text-transform: uppercase; }
      .author { fill: rgba(255,255,255,0.8); font-family: ` + FONT_CLARITAS + `; }
      .subtitle { fill: rgba(255,255,255,0.9); font-family: ` + FONT_CLARITAS + `; }
      .date { fill: rgba(255,255,255,0.6); font-family: ` + FONT_CLARITAS + `; }
    `,
  };

  const measureCanvas = document.createElement("canvas");
  measureCanvas.width = W;
  measureCanvas.height = H;
  const measureCtx = measureCanvas.getContext("2d");

  function wrapText(font, text, maxWidth) {
    if (!text || !String(text).trim()) return [];
    const words = String(text).trim().split(/\s+/);
    const lines = [];
    let current = "";
    measureCtx.font = font;
    for (let i = 0; i < words.length; i++) {
      const test = current ? current + " " + words[i] : words[i];
      const metrics = measureCtx.measureText(test);
      if (metrics.width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function escapeXml(s) {
    if (s == null) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function buildSvg(options) {
    const theme = options.theme || "classic";
    const customCss = (options.customCss || "").trim();
    const title = options.title || "Post title";
    const author = options.author || "Author";
    const subtitle = options.subtitle || "";
    const date = options.date || "";
    const logoUrl = (options.logoUrl || "").trim();
    const fontScale = options.fontScale ?? 1;

    const titleSize = Math.round(BASE_TITLE_SIZE * fontScale);
    const isClaritas = theme === "claritas" || theme === "claritas-dark";
    const measureFont = isClaritas
      ? "900 " + titleSize + "px " + FONT_CLARITAS
      : "600 " + titleSize + "px " + FONT_SERIF;
    const maxTextWidth = W - PADDING * 2;
    const titleForMeasure = isClaritas ? title.toUpperCase() : title;
    const titleLines = wrapText(measureFont, titleForMeasure, maxTextWidth);
    const lineHeight = titleSize * 1.25;
    const totalTitleHeight = titleLines.length * lineHeight;
    const authorOffset = AUTHOR_SIZE * 1.5;
    let blockHeight = totalTitleHeight + authorOffset;
    if (subtitle) blockHeight += SUBTITLE_SIZE * 1.4;
    if (date) blockHeight += DATE_SIZE * 1.3;
    let startY = (H - blockHeight) / 2 + totalTitleHeight / 2;

    const themeCss = themeStyles[theme] || themeStyles.classic;
    const forExport = options.forExport === true;
    const interImport = isClaritas && !forExport
      ? "@import url(\"https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap\");\n  "
      : "";
    var safeCustomCss = (customCss || "").trim();
    safeCustomCss = safeCustomCss.replace(/<\/style>/gi, "<\\/style>");
    const styleContent =
      interImport +
      themeCss +
      "\n  .title { font-size: " +
      titleSize +
      "px; }\n  .author { font-size: " +
      AUTHOR_SIZE +
      "px; }\n  .subtitle { font-size: " +
      SUBTITLE_SIZE +
      "px; }\n  .date { font-size: " +
      DATE_SIZE +
      "px; }\n" +
      (safeCustomCss ? "\n  /* Custom */\n  " + safeCustomCss.replace(/\n/g, "\n  ") : "");

    let accentBar = "";
    if (theme === "accent") {
      accentBar =
        '<rect class="accent-bar" x="0" y="0" width="' + W + '" height="' + ACCENT_BAR_HEIGHT + '"/>';
    }
    const showBearFace = theme === "bear" || theme === "claritas" || theme === "claritas-dark";
    const bearFace = showBearFace
      ? '<text class="bear-face" x="' + W / 2 + '" y="' + (H - BEAR_FACE_BOTTOM_OFFSET) + '" text-anchor="middle">ʕ•ᴥ•ʔ</text>'
      : "";

    let titleSvg = "";
    if (titleLines.length) {
      const firstY = startY - (titleLines.length * lineHeight) / 2 + lineHeight / 2;
      const toDisplay = isClaritas ? function (s) { return s.toUpperCase(); } : function (s) { return s; };
      titleSvg =
        '<tspan x="' + W / 2 + '" y="' + firstY + '">' + escapeXml(toDisplay(titleLines[0])) + "</tspan>" +
        titleLines.slice(1).map(function (line, i) {
          const y = firstY + (i + 1) * lineHeight;
          return '<tspan x="' + W / 2 + '" y="' + y + '">' + escapeXml(toDisplay(line)) + "</tspan>";
        }).join("");
    }

    let authorY = startY + totalTitleHeight / 2 + authorOffset / 2;
    let subtitleY = authorY + AUTHOR_SIZE / 2 + SUBTITLE_SIZE * 0.8;
    let dateY = subtitleY + (subtitle ? SUBTITLE_SIZE * 0.6 : 0) + (subtitle ? DATE_SIZE * 0.8 : 0);

    let subtitleSvg = subtitle
      ? '<text class="subtitle" x="' + W / 2 + '" y="' + subtitleY + '" text-anchor="middle">' + escapeXml(subtitle) + "</text>"
      : "";
    let dateSvg = date
      ? '<text class="date" x="' + W / 2 + '" y="' + dateY + '" text-anchor="middle">' + escapeXml(date) + "</text>"
      : "";

    let logoSvg = "";
    if (logoUrl) {
      const logoX = W - PADDING - LOGO_SIZE;
      const logoY = PADDING;
      logoSvg =
        '<image class="logo" href="' +
        escapeXml(logoUrl) +
        '" x="' +
        logoX +
        '" y="' +
        logoY +
        '" width="' +
        LOGO_SIZE +
        '" height="' +
        LOGO_SIZE +
        '" preserveAspectRatio="xMidYMid meet"/>';
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' +
      W +
      " " +
      H +
      '" width="' +
      W +
      '" height="' +
      H +
      '">' +
      "<style>" +
      styleContent +
      "</style>" +
      '<rect class="bg" width="' +
      W +
      '" height="' +
      H +
      '"/>' +
      accentBar +
      logoSvg +
      '<text class="title" text-anchor="middle" dominant-baseline="middle">' +
      titleSvg +
      "</text>" +
      '<text class="author" x="' +
      W / 2 +
      '" y="' +
      authorY +
      '" text-anchor="middle">' +
      escapeXml(author) +
      "</text>" +
      subtitleSvg +
      dateSvg +
      bearFace +
      "</svg>"
    );
  }

  function renderPreview() {
    const svg = buildSvg(getState());
    previewEl.innerHTML = svg;
  }

  function getState() {
    return {
      title: titleEl.value.trim() || "Post title",
      author: authorEl.value.trim() || "Author",
      subtitle: subtitleEl.value.trim(),
      date: dateEl.value.trim(),
      logoUrl: logoUrlEl.value.trim(),
      theme: currentTheme,
      fontScale: parseFloat(fontScaleEl.value, 10),
      customCss: customCssEl.value.trim(),
    };
  }

  function downloadImage(canvas, filename) {
    const link = document.createElement("a");
    link.download = filename || "bear-feature-image.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function inlineLogoAsDataUrl(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        try {
          resolve(c.toDataURL("image/png"));
        } catch (e) {
          resolve(null);
        }
      };
      img.onerror = function () {
        resolve(null);
      };
      img.src = url;
    });
  }

  function exportPng() {
    const state = getState();
    var svgStr = buildSvg({ ...state, forExport: true });

    const doExport = (finalSvg) => {
      const blob = new Blob([finalSvg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const title = titleEl.value.trim();
        const slug = title
          ? title
              .slice(0, 30)
              .replace(/[^\w\u4e00-\u9fa5-]/g, "-")
              .replace(/-+/g, "-")
              .replace(/^-|-$/g, "") || "bear-feature-image"
          : "bear-feature-image";
        downloadImage(canvas, slug + ".png");
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        alert("Export failed. Check that your custom CSS and Logo URL are valid.");
      };
      img.src = url;
    };

    if (state.logoUrl) {
      inlineLogoAsDataUrl(state.logoUrl).then((dataUrl) => {
        if (dataUrl) {
          const escaped = escapeXml(state.logoUrl);
          const safeDataUrl = dataUrl.replace(/"/g, "&quot;");
          svgStr = svgStr.replace("href=\"" + escaped + "\"", "href=\"" + safeDataUrl + "\"");
        } else {
          svgStr = svgStr.replace(/<image[^>]*class="logo"[^>]*\/>/, "");
        }
        doExport(svgStr);
      });
    } else {
      doExport(svgStr);
    }
  }

  const previewEl = document.getElementById("preview");
  const titleEl = document.getElementById("title");
  const authorEl = document.getElementById("author");
  const subtitleEl = document.getElementById("subtitle");
  const dateEl = document.getElementById("date");
  const logoUrlEl = document.getElementById("logoUrl");
  const fontScaleEl = document.getElementById("fontScale");
  const customCssEl = document.getElementById("customCss");
  const downloadBtn = document.getElementById("download");
  const themeBtns = document.querySelectorAll(".theme-btn");

  let currentTheme = "classic";

  function bindEvents() {
    [titleEl, authorEl, subtitleEl, dateEl, logoUrlEl, fontScaleEl, customCssEl].forEach((el) => {
      if (el) el.addEventListener("input", renderPreview);
    });

    themeBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const theme = this.getAttribute("data-theme");
        if (!theme || !themeStyles[theme]) return;
        currentTheme = theme;
        themeBtns.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        renderPreview();
      });
    });

    downloadBtn.addEventListener("click", exportPng);
  }

  bindEvents();
  renderPreview();
})();
