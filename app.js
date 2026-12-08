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
  const COVER_PHOTO = { x: 634, y: 139, width: 480, height: 402 };

  var FONT_SERIF = "Georgia, \"Songti SC\", \"SimSun\", \"NSimSun\", serif";
  var FONT_SANS = "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", \"Hiragino Sans GB\", sans-serif";
  var FONT_CLARITAS = "'Inter', Verdana, system-ui, sans-serif";
  const FONT_ANOTHER_DAYU = '"Noto Sans SC", "PingFang SC", Arial, sans-serif';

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
    "another-dayu": `
      .bg { fill: #f8f8f8; }
      .frame { fill: #fff; stroke: #171817; stroke-width: 3; }
      .title, .site-name { fill: #191a19; font-family: ` + FONT_ANOTHER_DAYU + `; }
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

  function coverTitleRows(title, photo, scale) {
    const maxWidth = photo ? 472 : 980;
    const ruler = document.createElement("div");
    Object.assign(ruler.style, {
      position: "absolute", visibility: "hidden", pointerEvents: "none",
      width: (maxWidth - 2) + "px", lineBreak: "strict", overflowWrap: "anywhere",
    });
    ruler.setAttribute("aria-hidden", "true");
    const textNode = document.createTextNode("");
    ruler.append(textNode);
    document.body.append(ruler);
    const segmenter = typeof Intl.Segmenter === "function"
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
      : null;
    const range = document.createRange();

    function fitBlock(text, maximumSize, weight, maxHeight, preferSingleLine = false) {
      textNode.data = text;
      let offset = 0;
      const graphemes = segmenter ? Array.from(segmenter.segment(text)) : Array.from(text, segment => {
        const index = offset;
        offset += segment.length;
        return { segment, index };
      });
      for (let size = maximumSize; size >= 1; size--) {
        const lineHeight = size * 1.2;
        const font = weight + " " + size + "px " + FONT_ANOTHER_DAYU;
        ruler.style.font = font;
        ruler.style.lineHeight = String(lineHeight) + "px";
        measureCtx.font = font;

        // Read line breaks from the browser so CJK punctuation and Latin words wrap naturally.
        const top = ruler.getBoundingClientRect().top;
        const lineText = new Map();
        for (const { segment, index } of graphemes) {
          range.setStart(textNode, index);
          range.setEnd(textNode, index + segment.length);
          const rect = range.getClientRects()[0];
          if (rect?.width) {
            const line = Math.round((rect.top - top) / lineHeight);
            lineText.set(line, (lineText.get(line) || "") + segment);
          }
        }
        const lines = Array.from(lineText.values(), line => line.trim());
        const fits = (!preferSingleLine || size <= 27 || lines.length === 1) &&
          lines.length * lineHeight <= maxHeight &&
          lines.every(line => measureCtx.measureText(line).width <= maxWidth);
        if (fits || size === 1) return { lines, lineHeight, font, size, weight };
      }
    }

    try {
      const text = title.replace(/\s+/g, " ");
      const maxSize = Math.round((photo ? 65 : 94) * scale);
      const qualifier = photo && text.match(/^(.+?)\s*([（(][^（）()]+[）)])$/u);
      const blocks = qualifier
        ? [fitBlock(qualifier[1], maxSize, 700, 234), fitBlock(qualifier[2], 35, 600, 86, true)]
        : [fitBlock(text, maxSize, 700, 320)];
      const rows = [];
      let baseline = 0;
      for (const [index, block] of blocks.entries()) {
        measureCtx.font = block.font;
        for (const line of block.lines) {
          const metrics = measureCtx.measureText(line);
          rows.push({ line, baseline, metrics, size: block.size, weight: block.weight, detail: index > 0 });
          baseline += block.lineHeight;
        }
        if (index === 0 && blocks.length > 1) baseline -= 10;
      }
      if (!rows.length) return "";
      const last = rows[rows.length - 1];
      const offsetY = 340 + (rows[0].metrics.actualBoundingBoxAscent -
        last.baseline - last.metrics.actualBoundingBoxDescent) / 2;
      return rows.map(row => '<text class="title' + (row.detail ? " title-detail" : "") +
        '" x="106" y="' + (offsetY + row.baseline) + '" font-size="' + row.size +
        '" font-weight="' + row.weight + '">' + escapeXml(row.line) + "</text>").join("");
    } finally {
      ruler.remove();
    }
  }

  function buildAnotherDayuSvg(title, photo, fontScale, customCss) {
    const { x, y, width, height } = COVER_PHOTO;
    const image = photo ? (
      '<defs><clipPath id="cover-photo-mask"><rect x="' + x + '" y="' + y +
      '" width="' + width + '" height="' + height + '" rx="5"/></clipPath></defs>' +
      '<image class="cover-photo" x="' + x + '" y="' + y + '" width="' + width +
      '" height="' + height + '" href="' + escapeXml(photo) + '" clip-path="url(#cover-photo-mask)"/>'
    ) : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">' +
      "<style>" + themeStyles["another-dayu"] + customCss.replace(/<\/style>/gi, "<\\/style>") + "</style>" +
      '<rect class="bg" width="1200" height="630"/><path class="frame" d="M52 55H289V106H1148V574H52Z"/>' +
      '<text class="site-name" x="170.5" y="80.5" text-anchor="middle" dominant-baseline="middle"' +
      ' font-size="24" font-weight="650">Another Dayu</text>' +
      image + coverTitleRows(title, photo, fontScale) + "</svg>";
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
    if (theme === "another-dayu") {
      return buildAnotherDayuSvg(title, options.coverPhoto, fontScale, customCss);
    }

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
    const photoTheme = currentTheme === "another-dayu";
    standardDetails.hidden = photoTheme;
    coverPhotoFields.hidden = !photoTheme;
    downloadBtn.disabled = photoTheme && !coverPhoto && !clearCover.hidden;
    previewEl.innerHTML = buildSvg(getState());
  }

  function getState() {
    return {
      title: titleEl.value.trim() || "Post title",
      author: authorEl.value.trim() || "Author",
      subtitle: subtitleEl.value.trim(),
      date: dateEl.value.trim(),
      logoUrl: currentTheme === "another-dayu" ? "" : logoUrlEl.value.trim(),
      coverPhoto,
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

  function inlineImageAsDataUrl(url, crop) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      const timeout = crop ? setTimeout(() => complete(null), 15000) : null;
      function complete(result) {
        if (timeout) clearTimeout(timeout);
        img.onload = null;
        img.onerror = null;
        resolve(result);
      }
      img.onload = function () {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = crop ? crop.width : img.naturalWidth;
          canvas.height = crop ? crop.height : img.naturalHeight;
          const ctx = canvas.getContext("2d");
          if (crop) {
            const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
            const width = canvas.width / scale;
            const height = canvas.height / scale;
            ctx.drawImage(img, (img.naturalWidth - width) / 2, (img.naturalHeight - height) / 2,
              width, height, 0, 0, canvas.width, canvas.height);
          } else {
            ctx.drawImage(img, 0, 0);
          }
          complete(canvas.toDataURL("image/png"));
        } catch {
          complete(null);
        }
      };
      img.onerror = () => complete(null);
      img.src = url;
    });
  }

  function photoStatus(message, error = false) {
    coverStatus.textContent = message;
    coverStatus.hidden = !message;
    coverStatus.classList.toggle("is-error", error);
  }

  function updateCoverPhoto() {
    const nextRequest = ++photoRequest;
    clearTimeout(photoDebounce);
    coverPhoto = null;
    const file = coverFile.files[0];
    const url = coverUrl.value.trim();
    clearCover.hidden = !file && !url;
    photoStatus(clearCover.hidden ? "" : "Loading photo…");
    renderPreview();
    if (clearCover.hidden) return;

    async function load() {
      const objectUrl = file ? URL.createObjectURL(file) : null;
      try {
        const address = new URL(objectUrl || url);
        if (!file && (address.protocol !== "https:" || address.username || address.password)) {
          throw new Error("Invalid cover URL");
        }
        const photo = await inlineImageAsDataUrl(address.href, COVER_PHOTO);
        if (nextRequest !== photoRequest) return;
        coverPhoto = photo;
        const error = file ? "This file could not be opened as an image."
          : "This link could not be loaded. Use a direct HTTPS image link that allows cross-origin access, or choose a file.";
        photoStatus(photo ? "" : error, !photo);
      } catch {
        if (nextRequest !== photoRequest) return;
        photoStatus("Enter a direct HTTPS image link or choose a file.", true);
      } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        if (nextRequest === photoRequest) renderPreview();
      }
    }

    if (file) load();
    else photoDebounce = setTimeout(load, 250);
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
      inlineImageAsDataUrl(state.logoUrl).then((dataUrl) => {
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
  const standardDetails = document.getElementById("standardDetails");
  const coverPhotoFields = document.getElementById("coverPhotoFields");
  const coverFile = document.getElementById("coverFile");
  const coverUrl = document.getElementById("coverUrl");
  const clearCover = document.getElementById("clearCover");
  const coverStatus = document.getElementById("coverStatus");

  let currentTheme = "classic";
  let coverPhoto = null;
  let photoRequest = 0;
  let photoDebounce;

  function bindEvents() {
    [titleEl, authorEl, subtitleEl, dateEl, logoUrlEl, fontScaleEl, customCssEl].forEach((el) => {
      if (el) el.addEventListener("input", renderPreview);
    });

    themeBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.theme === currentTheme));
      btn.addEventListener("click", function () {
        const theme = this.getAttribute("data-theme");
        if (!theme || !themeStyles[theme]) return;
        currentTheme = theme;
        themeBtns.forEach((button) => {
          const active = button === this;
          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
        });
        renderPreview();
      });
    });

    coverFile.addEventListener("change", () => {
      if (coverFile.files.length) coverUrl.value = "";
      updateCoverPhoto();
    });
    coverUrl.addEventListener("input", () => {
      if (coverUrl.value.trim()) coverFile.value = "";
      updateCoverPhoto();
    });
    clearCover.addEventListener("click", () => {
      coverFile.value = "";
      coverUrl.value = "";
      updateCoverPhoto();
      coverFile.focus();
    });
    downloadBtn.addEventListener("click", exportPng);
  }

  bindEvents();
  renderPreview();
})();
