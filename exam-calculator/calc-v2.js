/* Lernfino Exam Score Calculator v2 (TR | EN | DE)
   Supports: Goethe-Zertifikat (A1-C1), ÖSD (A1-C1), telc (A1, A2, B1, B2, Pflege, C1H),
   DTZ (A2-B1 BAMF rules), TestDaF Digital (TDN 3-5) */
(function () {
  "use strict";

  var I18N = {
    en: {
      backHome: "Back to Lernfino Home",
      ctaBtn: "Start Free on Web",
      title: "German Exam Score Calculator (Goethe, telc, ÖSD, DTZ, TestDaF)",
      subtitle: "Check official passing thresholds for Goethe A1–C1, ÖSD A1–C1, telc A1–C1 Hochschule & Pflege, DTZ A2–B1, and TestDaF Digital.",
      tabCalc: "Exam Score Calculator",
      tabCounter: "Schreiben Word Counter",
      tabLevel: "Placement Level Test",
      tabChance: "Chancenkarte Points",
      tabBavaria: "Bavarian Grade & Sperrkonto",
      institution: "Exam Provider",
      level: "Level / Format",
      reset: "Reset Scores",
      webCta: "Practise Full Timed Mock Exams Free in Lernfino →",
      playCta: "Google Play",
      missing: "Not entered",
      pass: "Passed",
      fail: "Below threshold",
      b1: "B1",
      a2: "A2",
      belowA2: "< A2",
      measured: "Entered",
      incompleteTitle: "Enter all parts to see your full result",
      incompleteDesc: "You have filled {done} of {total} sections.",
      goetheTotalRule: "Combined rule: total >= 60/100 (A2 also requires Written >= 45/75 and Oral >= 15/25)",
      goetheModRule: "Modular rule (B1–C1): each module is graded 0–100 and passed independently at >= 60",
      osdRule: "ÖSD A1–C1: pass requires >= 60% in Written (or per module where modular) and >= 60% in Oral",
      telcRule: "telc rule: Written >= 60% AND Oral >= 60% (both parts must be passed)",
      dtzRule: "DTZ (BAMF): B1 requires Sprechen >= 75/100 AND at least one of (Hören+Lesen >= 33/45 OR Schreiben >= 15/20)",
      testdafRule: "TestDaF Digital: TDN 3, TDN 4 or TDN 5 per skill. Most German universities require 4 × TDN 4 (16+ total).",
      passTitle: "Passed · {label}",
      failTitle: "Not yet passed · {label}",
      goetheTotalPass: "Written {w}/75 + Oral {o}/25 = {t}/100 (>= 60 required). Ready for certification!",
      goetheTotalFail: "Written {w}/75 + Oral {o}/25 = {t}/100. {reason}",
      reasonA2W: "Goethe A2 requires at least 45/75 in Written.",
      reasonA2O: "Goethe A2 requires at least 15/25 in Oral.",
      reasonTot: "At least 60/100 total points are required.",
      modPass: "All 4 modules reached >= 60/100. Every module passed!",
      modFail: "Modules below 60/100: {list}. You can retake failed modules individually.",
      telcPass: "Written {w}/{wMax} ({wPct}%) and Oral {o}/{oMax} ({oPct}%) — both >= 60%. Total: {tot}/{totMax} ({totPct}%).",
      telcFail: "Written {w}/{wMax} ({wPct}%) · Oral {o}/{oMax} ({oPct}%). Both Written and Oral must reach at least 60%.",
      dtzB1Title: "DTZ Overall Result: B1 Passed!",
      dtzA2Title: "DTZ Overall Result: A2 Achieved (not B1 yet)",
      dtzFailTitle: "DTZ Overall Result: Below A2",
      dtzDesc: "Hören+Lesen: {hl}/45 ({hlLvl}) · Schreiben: {sc}/20 ({scLvl}) · Sprechen: {sp}/100 ({spLvl}).",
      tdPassTitle: "University Admission Ready (4 × TDN 4+)",
      tdWarnTitle: "Partial TDN Result (Total {sum}/20)",
      tdDesc: "Your TDN levels: Lesen {r}, Hören {l}, Schreiben {w}, Sprechen {s}. Most German universities require at least TDN 4 in all four sections.",
      skills: {
        listen: "Hören (Listening)",
        read: "Lesen (Reading)",
        write: "Schreiben (Writing)",
        speak: "Sprechen (Speaking)",
        hl: "Hören + Lesen (0–45 pts)",
        dtzWrite: "Schreiben (0–20 pts)",
        dtzSpeak: "Sprechen (0–100 pts)",
        telcWritten: "Schriftliche Prüfung (Written)",
        telcOral: "Mündliche Prüfung (Oral)"
      },
      scaleHint: "0 – {max} points",
      tdnLabel: "TDN Level (0 = below TDN 3, 3, 4, or 5)"
    },
    tr: {
      backHome: "lernfino.com Ana Sayfasına Dön",
      ctaBtn: "Web’de Ücretsiz Başla",
      title: "Almanca Sınav Puan Hesaplayıcı (Goethe, telc, ÖSD, DTZ, TestDaF)",
      subtitle: "Goethe A1–C1, ÖSD A1–C1, telc A1–C1 Hochschule & Pflege, DTZ A2–B1 ve TestDaF Digital için resmî geçme eşiklerini anında hesaplayın.",
      tabCalc: "Sınav Puan Hesaplayıcı",
      tabCounter: "Schreiben Kelime Sayacı",
      tabLevel: "Seviye Tespit Testi",
      tabChance: "Chancenkarte Puanı",
      tabBavaria: "Bavyera Notu & Sperrkonto",
      institution: "Sınav Kurumu",
      level: "Seviye / Biçim",
      reset: "Puanları Sıfırla",
      webCta: "Lernfino’da Gerçek Süreli Deneme Sınavı Çöz →",
      playCta: "Google Play",
      missing: "Girilmedi",
      pass: "Geçti",
      fail: "Eşik altı",
      b1: "B1 Başarılı",
      a2: "A2 Seviyesi",
      belowA2: "A2 Altı",
      measured: "Girildi",
      incompleteTitle: "Tam sonucu görmek için tüm bölümleri girin",
      incompleteDesc: "{total} bölümden {done} tanesini doldurdunuz.",
      goetheTotalRule: "Toplam puan kuralı: toplam >= 60/100 (A2’de ek olarak Yazılı >= 45/75 ve Sözlü >= 15/25)",
      goetheModRule: "Modüler kural (B1–C1): her modül 0–100 üzerinden ayrı değerlendirilir ve >= 60 ile geçilir",
      osdRule: "ÖSD A1–C1: geçmek için Yazılı (veya ilgili modüllerde) >= %60 ve Sözlü >= %60 gerekir",
      telcRule: "telc kuralı: Yazılı >= %60 VE Sözlü >= %60 (iki bölüm de ayrı ayrı geçilmelidir)",
      dtzRule: "DTZ (BAMF): B1 için Sprechen >= 75/100 VE (Hören+Lesen >= 33/45 VEYA Schreiben >= 15/20) gerekir",
      testdafRule: "TestDaF Digital: Her beceride TDN 3, TDN 4 veya TDN 5. Çoğu Alman üniversitesi 4 × TDN 4 ister.",
      passTitle: "Geçti · {label}",
      failTitle: "Henüz Geçemedi · {label}",
      goetheTotalPass: "Yazılı {w}/75 + Sözlü {o}/25 = {t}/100 (>= 60 şartı sağlandı). Tebrikler!",
      goetheTotalFail: "Yazılı {w}/75 + Sözlü {o}/25 = {t}/100. {reason}",
      reasonA2W: "Goethe A2 için Yazılı bölümde en az 45/75 gerekir.",
      reasonA2O: "Goethe A2 için Sözlü bölümde en az 15/25 gerekir.",
      reasonTot: "Geçmek için toplam en az 60/100 puan gerekir.",
      modPass: "4 modülün tamamı >= 60/100. Tüm modüllerden geçtiniz!",
      modFail: "60 puanın altında kalan modüller: {list}. Kalan modülleri tek tek tekrar edebilirsiniz.",
      telcPass: "Yazılı {w}/{wMax} (%{wPct}) ve Sözlü {o}/{oMax} (%{oPct}) — ikisi de >= %60. Toplam: {tot}/{totMax} (%{totPct}).",
      telcFail: "Yazılı {w}/{wMax} (%{wPct}) · Sözlü {o}/{oMax} (%{oPct}). Hem Yazılı hem Sözlü en az %60 olmalıdır.",
      dtzB1Title: "DTZ Genel Sonucu: B1 Başarıyla Geçildi!",
      dtzA2Title: "DTZ Genel Sonucu: A2 Sertifikası (Henüz B1 Değil)",
      dtzFailTitle: "DTZ Genel Sonucu: A2 Altı",
      dtzDesc: "Hören+Lesen: {hl}/45 ({hlLvl}) · Schreiben: {sc}/20 ({scLvl}) · Sprechen: {sp}/100 ({spLvl}).",
      tdPassTitle: "Üniversite Kabulüne Hazır (4 × TDN 4+)",
      tdWarnTitle: "Kısmi TDN Sonucu (Toplam {sum}/20)",
      tdDesc: "TDN seviyeleriniz: Lesen {r}, Hören {l}, Schreiben {w}, Sprechen {s}. Çoğu Alman üniversitesi dört beceride de en az TDN 4 ister.",
      skills: {
        listen: "Hören (Dinleme)",
        read: "Lesen (Okuma)",
        write: "Schreiben (Yazma)",
        speak: "Sprechen (Konuşma)",
        hl: "Hören + Lesen (0–45 puan)",
        dtzWrite: "Schreiben (0–20 puan)",
        dtzSpeak: "Sprechen (0–100 puan)",
        telcWritten: "Schriftliche Prüfung (Yazılı)",
        telcOral: "Mündliche Prüfung (Sözlü)"
      },
      scaleHint: "0 – {max} puan",
      tdnLabel: "TDN Seviyesi (0 = TDN 3 altı, 3, 4 veya 5)"
    },
    de: {
      backHome: "Zurück zur Startseite",
      ctaBtn: "Kostenlos im Web starten",
      title: "Deutsch-Prüfungsrechner (Goethe, telc, ÖSD, DTZ, TestDaF)",
      subtitle: "Berechne Bestehensgrenzen für Goethe A1–C1, ÖSD A1–C1, telc A1–C1 Hochschule & Pflege, DTZ A2–B1 und TestDaF Digital.",
      tabCalc: "Prüfungsrechner",
      tabCounter: "Schreiben-Wortzähler",
      tabLevel: "Einstufungstest",
      tabChance: "Chancenkarte-Rechner",
      tabBavaria: "Bayerische Formel & Sperrkonto",
      institution: "Prüfungsanbieter",
      level: "Niveau / Format",
      reset: "Zurücksetzen",
      webCta: "Jetzt echte Modelltests kostenlos bei Lernfino üben →",
      playCta: "Google Play",
      missing: "Offen",
      pass: "Bestanden",
      fail: "Unter Grenze",
      b1: "B1 erreicht",
      a2: "A2 erreicht",
      belowA2: "Unter A2",
      measured: "Eingegeben",
      incompleteTitle: "Bitte alle Teile ausfüllen",
      incompleteDesc: "{done} von {total} Teilen ausgefüllt.",
      goetheTotalRule: "Gesamtwertung: >= 60/100 (bei A2 zusätzlich Schriftlich >= 45/75 und Mündlich >= 15/25)",
      goetheModRule: "Modular (B1–C1): Jedes Modul wird einzeln mit 0–100 bewertet und ab 60 Punkten bestanden",
      osdRule: "ÖSD A1–C1: Bestehen ab 60 % im schriftlichen (bzw. je Modul) und 60 % im mündlichen Teil",
      telcRule: "telc-Regel: Schriftlich >= 60 % UND Mündlich >= 60 % erforderlich",
      dtzRule: "DTZ (BAMF): Für B1 sind Sprechen >= 75/100 UND mindestens (Hören+Lesen >= 33/45 ODER Schreiben >= 15/20) nötig",
      testdafRule: "TestDaF Digital: TDN 3, 4 oder 5 je Fertigkeit. Für das Studium meist 4 × TDN 4 erforderlich.",
      passTitle: "Bestanden · {label}",
      failTitle: "Noch nicht bestanden · {label}",
      goetheTotalPass: "Schriftlich {w}/75 + Mündlich {o}/25 = {t}/100 (>= 60 erreicht).",
      goetheTotalFail: "Schriftlich {w}/75 + Mündlich {o}/25 = {t}/100. {reason}",
      reasonA2W: "Für Goethe A2 sind mindestens 45/75 im schriftlichen Teil nötig.",
      reasonA2O: "Für Goethe A2 sind mindestens 15/25 im mündlichen Teil nötig.",
      reasonTot: "Insgesamt sind mindestens 60/100 Punkte erforderlich.",
      modPass: "Alle 4 Module >= 60/100. Jedes Modul bestanden!",
      modFail: "Module unter 60/100: {list}. Nicht bestandene Module können einzeln wiederholt werden.",
      telcPass: "Schriftlich {w}/{wMax} ({wPct} %) und Mündlich {o}/{oMax} ({oPct} %) — beide >= 60 %. Gesamt: {tot}/{totMax} ({totPct} %).",
      telcFail: "Schriftlich {w}/{wMax} ({wPct} %) · Mündlich {o}/{oMax} ({oPct} %). Beide Teile müssen >= 60 % erreichen.",
      dtzB1Title: "DTZ Gesamtergebnis: B1 bestanden!",
      dtzA2Title: "DTZ Gesamtergebnis: A2 erreicht (noch kein B1)",
      dtzFailTitle: "DTZ Gesamtergebnis: Unter A2",
      dtzDesc: "Hören+Lesen: {hl}/45 ({hlLvl}) · Schreiben: {sc}/20 ({scLvl}) · Sprechen: {sp}/100 ({spLvl}).",
      tdPassTitle: "Hochschulzugang erreicht (4 × TDN 4+)",
      tdWarnTitle: "Teilergebnis (Gesamt {sum}/20)",
      tdDesc: "TDN-Stufen: Lesen {r}, Hören {l}, Schreiben {w}, Sprechen {s}. Meist werden mindestens 4 × TDN 4 verlangt.",
      skills: {
        listen: "Hören",
        read: "Lesen",
        write: "Schreiben",
        speak: "Sprechen",
        hl: "Hören + Lesen (0–45 Pkt.)",
        dtzWrite: "Schreiben (0–20 Pkt.)",
        dtzSpeak: "Sprechen (0–100 Pkt.)",
        telcWritten: "Schriftliche Prüfung",
        telcOral: "Mündliche Prüfung"
      },
      scaleHint: "0 – {max} Punkte",
      tdnLabel: "TDN-Stufe (0 = unter TDN 3, 3, 4 oder 5)"
    }
  };

  var LEVELS_BY_EXAM = {
    goethe: ["A1", "A2", "B1", "B2", "C1"],
    osd: ["A1", "A2", "B1", "B2", "C1"],
    telc: ["A1", "A2", "B1", "B2", "Pflege", "C1H"],
    dtz: ["A2–B1"],
    testdaf: ["Digital"]
  };

  var TELC_MAX = {
    A1: { w: 45, o: 15 },
    A2: { w: 45, o: 15 },
    B1: { w: 225, o: 75 },
    B2: { w: 225, o: 75 },
    Pflege: { w: 66, o: 100 },
    C1H: { w: 166, o: 48 }
  };

  var state = {
    lang: (navigator.language || "en").toLowerCase().startsWith("tr") ? "tr" : (navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en",
    exam: "goethe",
    level: "B1",
    vals: {}
  };

  function fmt(s, map) {
    return s.replace(/\{(\w+)\}/g, function (_, k) { return map[k] !== undefined ? String(map[k]) : ""; });
  }

  function num(v, max) {
    if (v === "" || v === null || v === undefined) return null;
    var n = Number(String(v).replace(",", "."));
    if (!Number.isFinite(n)) return null;
    return Math.max(0, Math.min(max, n));
  }

  function r1(n) { return String(Math.round(n * 10) / 10); }

  function fieldsFor(exam, level) {
    if (exam === "dtz") {
      return [
        { key: "hl", labelKey: "hl", max: 45 },
        { key: "dtzWrite", labelKey: "dtzWrite", max: 20 },
        { key: "dtzSpeak", labelKey: "dtzSpeak", max: 100 }
      ];
    }
    if (exam === "telc") {
      var m = TELC_MAX[level] || { w: 225, o: 75 };
      return [
        { key: "telcWritten", labelKey: "telcWritten", max: m.w },
        { key: "telcOral", labelKey: "telcOral", max: m.o }
      ];
    }
    if (exam === "testdaf") {
      return [
        { key: "read", labelKey: "read", max: 5, tdn: true },
        { key: "listen", labelKey: "listen", max: 5, tdn: true },
        { key: "write", labelKey: "write", max: 5, tdn: true },
        { key: "speak", labelKey: "speak", max: 5, tdn: true }
      ];
    }
    return [
      { key: "read", labelKey: "read", max: 100 },
      { key: "listen", labelKey: "listen", max: 100 },
      { key: "write", labelKey: "write", max: 100 },
      { key: "speak", labelKey: "speak", max: 100 }
    ];
  }

  function applyStaticI18n() {
    var t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-v2-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-v2-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      var active = b.getAttribute("data-lang") === state.lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }

  function renderLevels() {
    var wrap = document.getElementById("calcLevelGroup");
    if (!wrap) return;
    var levels = LEVELS_BY_EXAM[state.exam] || ["B1"];
    if (levels.indexOf(state.level) === -1) state.level = levels[0];
    wrap.innerHTML = "";
    levels.forEach(function (lvl) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tool-seg-btn" + (lvl === state.level ? " active" : "");
      b.setAttribute("aria-pressed", String(lvl === state.level));
      b.textContent = lvl;
      b.addEventListener("click", function () {
        state.level = lvl;
        state.vals = {};
        renderAll();
      });
      wrap.appendChild(b);
    });
  }

  function renderInputs() {
    var t = I18N[state.lang];
    var grid = document.getElementById("calcModuleGrid");
    if (!grid) return;
    var fields = fieldsFor(state.exam, state.level);
    grid.innerHTML = "";
    fields.forEach(function (f) {
      var card = document.createElement("div");
      card.className = "tool-module-row";
      if (f.tdn) {
        card.innerHTML =
          '<div class="tool-module-head">' +
          '<span class="tool-module-name">' + t.skills[f.labelKey] + "</span>" +
          '<span class="tool-badge" data-b="' + f.key + '"></span>' +
          "</div>" +
          '<label class="tool-label" for="in-' + f.key + '">' + t.tdnLabel + "</label>" +
          '<select id="in-' + f.key + '" class="tool-input" data-in="' + f.key + '">' +
          '<option value="">—</option>' +
          '<option value="0">&lt; TDN 3 (0)</option>' +
          '<option value="3">TDN 3</option>' +
          '<option value="4">TDN 4</option>' +
          '<option value="5">TDN 5</option>' +
          "</select>" +
          '<div class="tool-module-note" data-n="' + f.key + '"></div>';
        var sel = card.querySelector("select");
        sel.value = state.vals[f.key] !== undefined ? String(state.vals[f.key]) : "";
        sel.addEventListener("change", function () {
          state.vals[f.key] = sel.value;
          evaluate();
        });
      } else {
        card.innerHTML =
          '<div class="tool-module-head">' +
          '<span class="tool-module-name">' + t.skills[f.labelKey] + "</span>" +
          '<span class="tool-badge" data-b="' + f.key + '"></span>' +
          "</div>" +
          '<label class="tool-label" for="in-' + f.key + '">' + fmt(t.scaleHint, { max: f.max }) + "</label>" +
          '<input id="in-' + f.key + '" class="tool-input" type="number" min="0" max="' + f.max + '" step="0.5" placeholder="0–' + f.max + '" data-in="' + f.key + '" />' +
          '<div class="tool-module-note" data-n="' + f.key + '"></div>';
        var inp = card.querySelector("input");
        inp.value = state.vals[f.key] !== undefined ? String(state.vals[f.key]) : "";
        inp.addEventListener("input", function () {
          state.vals[f.key] = inp.value;
          evaluate();
        });
      }
      grid.appendChild(card);
    });
  }

  function setBadge(key, cls, text, note) {
    var b = document.querySelector('[data-b="' + key + '"]');
    var n = document.querySelector('[data-n="' + key + '"]');
    if (b) { b.className = "tool-badge " + cls; b.textContent = text; }
    if (n) { n.textContent = note || ""; }
  }

  function evaluate() {
    var t = I18N[state.lang];
    var pill = document.getElementById("calcRulePill");
    var verdict = document.getElementById("calcVerdict");
    var fields = fieldsFor(state.exam, state.level);

    if (pill) {
      if (state.exam === "goethe") pill.textContent = (state.level === "A1" || state.level === "A2") ? t.goetheTotalRule : t.goetheModRule;
      else if (state.exam === "osd") pill.textContent = t.osdRule;
      else if (state.exam === "telc") pill.textContent = t.telcRule;
      else if (state.exam === "dtz") pill.textContent = t.dtzRule;
      else pill.textContent = t.testdafRule;
    }

    var parsed = {};
    var done = 0;
    fields.forEach(function (f) {
      var v = num(state.vals[f.key], f.max);
      parsed[f.key] = v;
      if (v !== null) done++;
    });

    if (state.exam === "goethe" || state.exam === "osd") {
      var isTotal = state.exam === "goethe" && (state.level === "A1" || state.level === "A2");
      var failedMods = [];
      fields.forEach(function (f) {
        var v = parsed[f.key];
        if (v === null) setBadge(f.key, "is-incomplete", t.missing, "");
        else if (isTotal) setBadge(f.key, "is-measured", t.measured, r1(v / 4) + " / 25");
        else if (v >= 60) setBadge(f.key, "is-pass", t.pass, v + " / 100");
        else { failedMods.push(t.skills[f.labelKey]); setBadge(f.key, "is-fail", t.fail, v + " / 100"); }
      });

      if (done < 4) {
        showVerdict(verdict, "is-incomplete", t.incompleteTitle, fmt(t.incompleteDesc, { done: done, total: 4 }));
        return;
      }
      if (isTotal) {
        var w = (parsed.read + parsed.listen + parsed.write) / 4;
        var o = parsed.speak / 4;
        var tot = w + o;
        var ok = tot >= 60 && (state.level !== "A2" || (w >= 45 && o >= 15));
        var reason = state.level === "A2" && w < 45 ? t.reasonA2W : state.level === "A2" && o < 15 ? t.reasonA2O : t.reasonTot;
        showVerdict(
          verdict,
          ok ? "is-pass" : "is-fail",
          fmt(ok ? t.passTitle : t.failTitle, { label: "Goethe " + state.level }),
          fmt(ok ? t.goetheTotalPass : t.goetheTotalFail, { w: r1(w), o: r1(o), t: r1(tot), reason: reason })
        );
      } else {
        var okMod = failedMods.length === 0;
        var lbl = (state.exam === "osd" ? "ÖSD " : "Goethe ") + state.level;
        showVerdict(
          verdict,
          okMod ? "is-pass" : "is-fail",
          fmt(okMod ? t.passTitle : t.failTitle, { label: lbl }),
          okMod ? t.modPass : fmt(t.modFail, { list: failedMods.join(", ") })
        );
      }
      return;
    }

    if (state.exam === "telc") {
      var m = TELC_MAX[state.level];
      var wv = parsed.telcWritten, ov = parsed.telcOral;
      if (wv === null) setBadge("telcWritten", "is-incomplete", t.missing, "");
      else {
        var wp = (wv / m.w) * 100;
        setBadge("telcWritten", wp >= 60 ? "is-pass" : "is-fail", wp >= 60 ? t.pass : t.fail, wv + "/" + m.w + " (" + r1(wp) + "%)");
      }
      if (ov === null) setBadge("telcOral", "is-incomplete", t.missing, "");
      else {
        var op = (ov / m.o) * 100;
        setBadge("telcOral", op >= 60 ? "is-pass" : "is-fail", op >= 60 ? t.pass : t.fail, ov + "/" + m.o + " (" + r1(op) + "%)");
      }
      if (done < 2) {
        showVerdict(verdict, "is-incomplete", t.incompleteTitle, fmt(t.incompleteDesc, { done: done, total: 2 }));
        return;
      }
      var wPct = (wv / m.w) * 100, oPct = (ov / m.o) * 100, totPct = ((wv + ov) / (m.w + m.o)) * 100;
      var telcOk = wPct >= 60 && oPct >= 60;
      showVerdict(
        verdict,
        telcOk ? "is-pass" : "is-fail",
        fmt(telcOk ? t.passTitle : t.failTitle, { label: "telc " + state.level }),
        fmt(telcOk ? t.telcPass : t.telcFail, {
          w: wv, wMax: m.w, wPct: r1(wPct), o: ov, oMax: m.o, oPct: r1(oPct),
          tot: r1(wv + ov), totMax: m.w + m.o, totPct: r1(totPct)
        })
      );
      return;
    }

    if (state.exam === "dtz") {
      function dtzLvl(val, b1Min, a2Min) {
        if (val === null) return null;
        if (val >= b1Min) return "B1";
        if (val >= a2Min) return "A2";
        return "<A2";
      }
      var hlL = dtzLvl(parsed.hl, 33, 20);
      var scL = dtzLvl(parsed.dtzWrite, 15, 7);
      var spL = dtzLvl(parsed.dtzSpeak, 75, 35);
      [["hl", parsed.hl, 45, hlL], ["dtzWrite", parsed.dtzWrite, 20, scL], ["dtzSpeak", parsed.dtzSpeak, 100, spL]].forEach(function (row) {
        if (row[1] === null) setBadge(row[0], "is-incomplete", t.missing, "");
        else setBadge(row[0], row[3] === "B1" ? "is-pass" : row[3] === "A2" ? "is-measured" : "is-fail", row[3] === "B1" ? t.b1 : row[3] === "A2" ? t.a2 : t.belowA2, row[1] + " / " + row[2]);
      });
      if (done < 3) {
        showVerdict(verdict, "is-incomplete", t.incompleteTitle, fmt(t.incompleteDesc, { done: done, total: 3 }));
        return;
      }
      var isB1 = spL === "B1" && (hlL === "B1" || scL === "B1");
      var isA2 = !isB1 && spL !== "<A2" && (hlL !== "<A2" || scL !== "<A2");
      showVerdict(
        verdict,
        isB1 ? "is-pass" : isA2 ? "is-unverified" : "is-fail",
        isB1 ? t.dtzB1Title : isA2 ? t.dtzA2Title : t.dtzFailTitle,
        fmt(t.dtzDesc, { hl: parsed.hl, hlLvl: hlL, sc: parsed.dtzWrite, scLvl: scL, sp: parsed.dtzSpeak, spLvl: spL })
      );
      return;
    }

    // TestDaF Digital
    var sum = 0;
    var all4 = true;
    fields.forEach(function (f) {
      var v = parsed[f.key];
      if (v === null) { setBadge(f.key, "is-incomplete", t.missing, ""); all4 = false; }
      else {
        sum += v;
        if (v < 4) all4 = false;
        setBadge(f.key, v >= 4 ? "is-pass" : v === 3 ? "is-measured" : "is-fail", v >= 3 ? "TDN " + v : "< TDN 3", "");
      }
    });
    if (done < 4) {
      showVerdict(verdict, "is-incomplete", t.incompleteTitle, fmt(t.incompleteDesc, { done: done, total: 4 }));
      return;
    }
    var lblTdn = function (v) { return v >= 3 ? "TDN " + v : "<TDN 3"; };
    showVerdict(
      verdict,
      all4 ? "is-pass" : "is-unverified",
      all4 ? t.tdPassTitle : fmt(t.tdWarnTitle, { sum: sum }),
      fmt(t.tdDesc, { r: lblTdn(parsed.read), l: lblTdn(parsed.listen), w: lblTdn(parsed.write), s: lblTdn(parsed.speak) })
    );
  }

  function showVerdict(el, cls, title, desc) {
    if (!el) return;
    el.className = "tool-verdict " + cls;
    el.innerHTML = '<div class="tool-verdict-title"></div><div class="tool-verdict-desc"></div>';
    el.querySelector(".tool-verdict-title").textContent = title;
    el.querySelector(".tool-verdict-desc").textContent = desc;
  }

  function renderAll() {
    applyStaticI18n();
    document.querySelectorAll("[data-calc-exam]").forEach(function (b) {
      var active = b.getAttribute("data-calc-exam") === state.exam;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderLevels();
    renderInputs();
    evaluate();
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Theme toggle
    var themeBtn = document.getElementById("themeToggle");
    var savedTheme = localStorage.getItem("lernfino-theme");
    if (savedTheme === "dark" || savedTheme === "light") document.documentElement.setAttribute("data-theme", savedTheme);
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("lernfino-theme", next);
      });
    }

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        state.lang = b.getAttribute("data-lang") || "en";
        renderAll();
      });
    });

    document.querySelectorAll("[data-calc-exam]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.exam = b.getAttribute("data-calc-exam") || "goethe";
        state.vals = {};
        renderAll();
      });
    });

    var resetBtn = document.getElementById("calcResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.vals = {};
        renderAll();
      });
    }

    renderAll();
  });
})();
