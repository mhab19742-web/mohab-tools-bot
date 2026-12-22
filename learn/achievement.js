/* مسار تعليم الأمان — ملف الإنجاز PDF
   بيبني PDF من غير أي مكتبة خارجية: كل صفحة بتترسم على كانفس (عشان العربي يطلع مظبوط)،
   وبتتحوّل JPEG، وبنلفّها في ملف PDF بسيط فيه صور بس. النتيجة ملف واحد يتحمّل بضغطة.
   الاستخدام: window.LEARN_ACHIEVEMENT.build(data) → { blob, filename, pages } */
(function () {
  'use strict';

  var PW = 1000, PH = 1414; /* 1000×1414 ≈ A4 بـ ~120dpi */
  var PAGE_W = 595.28, PAGE_H = 841.89; /* A4 بالنقط */

  function font(g, weight, size) {
    g.font = weight + ' ' + size + 'px Cairo, "Noto Naskh Arabic", Tahoma, sans-serif';
  }

  function bg(g) {
    var grad = g.createLinearGradient(0, 0, PW, PH);
    grad.addColorStop(0, '#16040c'); grad.addColorStop(.5, '#0a0307'); grad.addColorStop(1, '#1d0510');
    g.fillStyle = grad; g.fillRect(0, 0, PW, PH);
    var glow = g.createRadialGradient(PW / 2, -160, 60, PW / 2, -160, PW * .95);
    glow.addColorStop(0, 'rgba(255,43,77,.42)'); glow.addColorStop(1, 'rgba(255,43,77,0)');
    g.fillStyle = glow; g.fillRect(0, 0, PW, PH);
    var grid = 'rgba(255,43,77,.055)';
    g.strokeStyle = grid; g.lineWidth = 1;
    for (var x = 0; x < PW; x += 42) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, PH); g.stroke(); }
    for (var y = 0; y < PH; y += 42) { g.beginPath(); g.moveTo(0, y); g.lineTo(PW, y); g.stroke(); }
  }

  function frame(g) {
    g.strokeStyle = 'rgba(255,43,77,.6)'; g.lineWidth = 4;
    g.strokeRect(36, 36, PW - 72, PH - 72);
    g.strokeStyle = 'rgba(255,107,131,.28)'; g.lineWidth = 1.5;
    g.strokeRect(52, 52, PW - 104, PH - 104);
  }

  function brandLine(g, y) {
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = '#ff8fa1'; font(g, '600', 30);
    g.fillText('مهاب الجوكࢪ', PW / 2, y);
  }

  function footerLine(g, txt) {
    g.textAlign = 'center'; g.direction = 'ltr';
    g.fillStyle = 'rgba(255,255,255,.32)'; font(g, '400', 20);
    g.fillText(txt, PW / 2, PH - 74);
  }

  function fitText(g, txt, maxW, start, weight, min) {
    var size = start;
    do { font(g, weight, size); size -= 4; } while (g.measureText(txt).width > maxW && size > min);
    font(g, weight, size);
  }

  function drawBadgeGrid(g, badges, opts) {
    var cols = opts.cols || 2;
    var x0 = opts.x, y0 = opts.y, rowH = opts.rowH || 74, colW = (PW - x0 * 2) / cols;
    badges.forEach(function (b, i) {
      var c = i % cols, r = Math.floor(i / cols);
      var x = opts.rtl ? x0 + colW * (cols - 1 - c) : x0 + colW * c;
      var y = y0 + r * rowH;
      g.textAlign = 'right'; g.direction = 'rtl';
      var iconSize = Math.max(16, Math.round(rowH * 0.36));
      var labelSize = Math.max(13, Math.round(rowH * 0.27));
      g.fillStyle = b.got ? 'rgba(53,224,138,.14)' : 'rgba(255,255,255,.05)';
      roundRect(g, x + 6, y, colW - 12, rowH - 10, 12); g.fill();
      g.strokeStyle = b.got ? 'rgba(53,224,138,.45)' : 'rgba(255,45,80,.18)'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = b.got ? '#a8f5c9' : 'rgba(255,255,255,.35)';
      font(g, '700', iconSize); g.textAlign = 'center';
      g.fillText(b.icon, x + colW - 38, y + rowH / 2 - 2);
      g.textAlign = 'right';
      g.fillStyle = b.got ? '#f2fbf6' : 'rgba(255,255,255,.45)';
      font(g, '500', labelSize);
      var label = b.label;
      while (g.measureText(label).width > colW - 100 && label.length > 8) label = label.slice(0, -2);
      g.fillText(label, x + colW - 64, y + rowH / 2 - 2);
    });
    return y0 + Math.ceil(badges.length / cols) * rowH;
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  /* ===== الصفحات ===== */
  function pageCover(g, d) {
    bg(g); frame(g);
    brandLine(g, 150);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '500', 26);
    g.fillText('ملف إنجاز', PW / 2, 208);
    g.fillStyle = '#fff'; font(g, '800', 64);
    g.fillText('مسار تعليم الأمان', PW / 2, 300);
    g.strokeStyle = 'rgba(255,43,77,.5)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(PW / 2 - 260, 340); g.lineTo(PW / 2 + 260, 340); g.stroke();

    g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 24);
    g.fillText('لصاحب الملف', PW / 2, 400);
    g.fillStyle = '#ffe3e8'; fitText(g, d.name || '—', PW - 240, 74, '700', 34);
    g.fillText(d.name || '—', PW / 2, 480);

    g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '400', 22);
    g.fillText('تاريخ الإصدار ' + d.date, PW / 2, 528);

    /* صناديق الأرقام */
    var stats = [
      { v: d.stagesDone + ' / ' + d.stagesTotal, l: 'مراحل خلصتها' },
      { v: d.finalScore ? d.finalScore + ' / ' + d.finalTotal : '—', l: 'الاختبار النهائي' },
      { v: d.badgesGot + ' / ' + d.badgesTotal, l: 'بادجات' }
    ];
    var boxW = (PW - 200 - 40) / 3;
    stats.forEach(function (s, i) {
      var x = PW - 100 - boxW - i * (boxW + 20);
      g.fillStyle = 'rgba(255,43,77,.09)'; roundRect(g, x, 580, boxW, 120, 16); g.fill();
      g.strokeStyle = 'rgba(255,45,80,.28)'; g.lineWidth = 1.5; g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#fff'; font(g, '700', 30);
      g.fillText(s.v, x + boxW / 2, 632);
      g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '400', 19);
      g.fillText(s.l, x + boxW / 2, 672);
    });

    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.62)'; font(g, '500', 24);
    g.fillText('البادجات اللي جمعتها', PW / 2, 762);
    var rows = Math.ceil(d.badges.length / 2);
    var availH = (PH - 230) - 784;
    drawBadgeGrid(g, d.badges, { x: 100, y: 784, cols: 2, rowH: Math.max(44, Math.min(64, Math.floor(availH / Math.max(rows, 1)))), rtl: true });

    if (d.code) {
      g.textAlign = 'center'; g.direction = 'ltr';
      g.fillStyle = 'rgba(255,255,255,.45)'; font(g, '400', 20);
      g.fillText('code: ' + d.code, PW / 2, PH - 150);
    }
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.4)'; font(g, '400', 19);
    g.fillText('كل صفحة في الملف ده جزء من إنجازك — الشهادات والبادجات والتفاصيل.', PW / 2, PH - 114);
    footerLine(g, d.site);
  }

  function pagePathCert(g, d) {
    bg(g); frame(g);
    brandLine(g, 150);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = '#fff'; font(g, '700', 52);
    g.fillText('شهادة إتمام المسار', PW / 2, 236);
    g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 24);
    g.fillText('مسار تعليم الأمان — عشر مراحل من الصفر', PW / 2, 286);

    g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 24);
    g.fillText('تُمنح هذه الشهادة إلى', PW / 2, 360);
    g.fillStyle = '#ffe3e8'; fitText(g, d.name || '—', PW - 240, 84, '700', 36);
    g.fillText(d.name || '—', PW / 2, 456);
    g.strokeStyle = 'rgba(255,43,77,.45)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(PW / 2 - 320, 496); g.lineTo(PW / 2 + 320, 496); g.stroke();

    g.fillStyle = 'rgba(255,255,255,.8)'; font(g, '600', 26);
    g.fillText('نتيجة الاختبار النهائي: ' + d.finalScore + ' من ' + d.finalTotal, PW / 2, 548);
    g.fillStyle = 'rgba(255,255,255,.62)'; font(g, '400', 23);
    g.fillText('بتاريخ ' + d.date, PW / 2, 592);

    /* المراحل */
    var cols = 5, chipW = (PW - 200) / cols;
    d.stages.forEach(function (s, i) {
      var r = Math.floor(i / cols), c = i % cols;
      var x = PW - 100 - chipW * (c + 1) + chipW / 2;
      var y = 670 + r * 124;
      g.fillStyle = s.done ? 'rgba(53,224,138,.13)' : 'rgba(255,255,255,.04)';
      g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2); g.fill();
      g.strokeStyle = s.done ? 'rgba(53,224,138,.55)' : 'rgba(255,45,80,.2)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = s.done ? '#a8f5c9' : 'rgba(255,255,255,.4)'; font(g, '600', 22);
      g.textAlign = 'center'; g.direction = 'rtl';
      g.fillText(s.num, x, y + 8);
      g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 17);
      g.fillText(s.short, x, y + 58);
    });

    /* شريط البادجات اللي خدها */
    var got = d.badges.filter(function (b) { return b.got; });
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '500', 22);
    g.fillText('البادجات: ' + d.badgesGot + ' من ' + d.badgesTotal, PW / 2, 950);
    var strip = got.slice(0, 8);
    if (strip.length) {
      var gap = Math.min(104, (PW - 220) / strip.length);
      var startX = PW / 2 + (strip.length - 1) * gap / 2;
      strip.forEach(function (b, i) {
        var x = startX - i * gap;
        g.fillStyle = 'rgba(53,224,138,.14)';
        g.beginPath(); g.arc(x, 1010, 30, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(53,224,138,.5)'; g.lineWidth = 2; g.stroke();
        g.fillStyle = '#a8f5c9'; font(g, '700', 24); g.textAlign = 'center';
        g.fillText(b.icon, x, 1018);
      });
    }

    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.5)'; font(g, '400', 21);
    g.fillText('كود التحقق: ' + d.shortId, PW / 2, 1130);
    g.direction = 'ltr'; g.fillStyle = 'rgba(255,255,255,.42)'; font(g, '400', 19);
    g.fillText(d.verifyUrl, PW / 2, 1172);
    footerLine(g, d.site);
  }

  function pageBadges(g, d) {
    bg(g); frame(g);
    brandLine(g, 140);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = '#fff'; font(g, '700', 48);
    g.fillText('البادجات', PW / 2, 220);
    g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 23);
    g.fillText('جمعت ' + d.badgesGot + ' من ' + d.badgesTotal + ' بادجة', PW / 2, 266);
    drawBadgeGrid(g, d.badges, { x: 90, y: 320, cols: 2, rowH: 88, rtl: true });
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.45)'; font(g, '400', 20);
    g.fillText('البادجات بتتجمع من المراحل والاختبارات والاختبار النهائي.', PW / 2, PH - 130);
    footerLine(g, d.site);
  }

  function pageStage(g, d, s) {
    bg(g); frame(g);
    brandLine(g, 140);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '400', 24);
    g.fillText('شهادة مرحلة', PW / 2, 208);
    g.fillStyle = '#fff'; fitText(g, 'مرحلة ' + s.num + ': ' + s.name, PW - 200, 46, '700', 28);
    g.fillText('مرحلة ' + s.num + ': ' + s.name, PW / 2, 284);
    g.strokeStyle = 'rgba(255,43,77,.45)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(PW / 2 - 300, 322); g.lineTo(PW / 2 + 300, 322); g.stroke();

    g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 23);
    g.fillText('خلصها', PW / 2, 396);
    g.fillStyle = '#ffe3e8'; fitText(g, d.name || '—', PW - 260, 70, '700', 32);
    g.fillText(d.name || '—', PW / 2, 478);

    g.fillStyle = 'rgba(255,255,255,.8)'; font(g, '600', 26);
    g.fillText('أفضل نتيجة في اختبار المرحلة: ' + s.score + ' من ' + s.total, PW / 2, 548);
    if (s.time) {
      g.fillStyle = 'rgba(255,255,255,.6)'; font(g, '400', 22);
      g.fillText('أسرع وقت: ' + s.time, PW / 2, 594);
    }
    g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '400', 21);
    g.fillText('تاريخ الإصدار ' + d.date, PW / 2, 640);

    /* ميدالية المرحلة */
    var my = 880;
    g.fillStyle = 'rgba(255,43,77,.1)';
    g.beginPath(); g.arc(PW / 2, my, 118, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,43,77,.5)'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = 'rgba(255,107,131,.3)'; g.lineWidth = 1.5;
    g.beginPath(); g.arc(PW / 2, my, 96, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#ffe3e8'; font(g, '800', 74);
    g.textAlign = 'center'; g.direction = 'rtl';
    g.fillText(s.num, PW / 2, my + 26);
    g.fillStyle = 'rgba(255,255,255,.55)'; font(g, '400', 21);
    g.fillText('مرحلة من عشر مراحل في مسار تعليم الأمان', PW / 2, my + 176);

    g.fillStyle = 'rgba(255,255,255,.5)'; font(g, '400', 20);
    g.fillText('كود التحقق: ' + s.shortId, PW / 2, PH - 210);
    g.direction = 'ltr'; g.fillStyle = 'rgba(255,255,255,.42)'; font(g, '400', 19);
    g.fillText(d.verifyUrl, PW / 2, PH - 176);
    footerLine(g, d.site);
  }

  /* ===== تجميع PDF ===== */
  function bytesFromDataUrl(url) {
    var b64 = url.slice(url.indexOf(',') + 1);
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function ascii(str) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function buildPdf(jpegs) {
    var chunks = [];
    var offsets = [];
    var pos = 0;
    function push(data) {
      chunks.push(data); pos += data.length;
    }
    function obj(n, body) {
      offsets[n] = pos;
      push(ascii(n + ' 0 obj\n'));
      push(body);
      push(ascii('\nendobj\n'));
    }

    push(ascii('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'));

    var n = jpegs.length;
    var pageIds = [], contentIds = [], imageIds = [];
    for (var i = 0; i < n; i++) {
      pageIds.push(3 + i * 3);
      contentIds.push(4 + i * 3);
      imageIds.push(5 + i * 3);
    }

    var kids = pageIds.map(function (id) { return id + ' 0 R'; }).join(' ');
    obj(1, ascii('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2, ascii('<< /Type /Pages /Kids [' + kids + '] /Count ' + n + ' >>'));

    for (var p = 0; p < n; p++) {
      var img = jpegs[p];
      obj(pageIds[p], ascii(
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PAGE_W + ' ' + PAGE_H + '] ' +
        '/Resources << /XObject << /Im0 ' + imageIds[p] + ' 0 R >> /ProcSet [/PDF /ImageC] >> ' +
        '/Contents ' + contentIds[p] + ' 0 R >>'
      ));
      var stream = 'q ' + PAGE_W + ' 0 0 ' + PAGE_H + ' 0 0 cm /Im0 Do Q';
      obj(contentIds[p], ascii('<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream'));
      offsets[imageIds[p]] = pos;
      push(ascii(imageIds[p] + ' 0 obj\n'));
      push(ascii('<< /Type /XObject /Subtype /Image /Width ' + img.w + ' /Height ' + img.h +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.bytes.length + ' >>\nstream\n'));
      push(img.bytes);
      push(ascii('\nendstream\nendobj\n'));
    }

    var total = 3 + n * 3;
    var xrefPos = pos;
    var xref = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (var k = 1; k < total; k++) {
      var off = offsets[k] || 0;
      var s = String(off);
      while (s.length < 10) s = '0' + s;
      xref += s + ' 00000 n \n';
    }
    xref += 'trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n';
    push(ascii(xref));

    var out = new Uint8Array(pos);
    var at = 0;
    chunks.forEach(function (c) { out.set(c, at); at += c.length; });
    return out;
  }

  function renderPage(draw, data) {
    var cv = document.createElement('canvas');
    cv.width = PW; cv.height = PH;
    var g = cv.getContext('2d');
    draw(g, data);
    return {
      w: PW, h: PH,
      bytes: bytesFromDataUrl(cv.toDataURL('image/jpeg', 0.72))
    };
  }

  function build(data) {
    var jpegs = [];
    jpegs.push(renderPage(pageCover, data));
    if (data.finalPassed) jpegs.push(renderPage(pagePathCert, data));
    jpegs.push(renderPage(pageBadges, data));
    data.stageCertPages.forEach(function (s) {
      jpegs.push(renderPage(function (g) { pageStage(g, data, s); }, data));
    });
    var bytes = buildPdf(jpegs);
    var blob = new Blob([bytes], { type: 'application/pdf' });
    return { blob: blob, pages: jpegs.length, filename: data.filename };
  }

  window.LEARN_ACHIEVEMENT = { build: build };
})();
