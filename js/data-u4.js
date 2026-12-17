/* 4B U4 – A balanced diet · Salesian Yip Hon Millennium Primary School · preloaded sample · d17 */
(function (global) {
  "use strict";

  const PART_B_PARAGRAPH = {
    id: "b-para",
    kind: "passage",
    label: "段落",
    beimo: false,
    html:
      "Fried food is bad for your skin and makes you fat. " +
      "Plus, French fries aren't good for your heart because they are salty. " +
      "You can bake sweet potato fries instead.",
    plain:
      "Fried food is bad for your skin and makes you fat. " +
      "Plus, French fries aren't good for your heart because they are salty. " +
      "You can bake sweet potato fries instead.",
    sentences: [
      {
        id: "b-s1",
        text: "Fried food is bad for your skin and makes you fat.",
        focus: null,
      },
      {
        id: "b-s2",
        text: "Plus, French fries aren't good for your heart because they are salty.",
        focus: null,
      },
      {
        id: "b-s3",
        text: "You can bake sweet potato fries instead.",
        focus: null,
      },
    ],
    focusPhrases: [],
  };

  const PART_B_RECITATION = {
    id: "b-recite",
    kind: "passage",
    label: "段落",
    beimo: true, // ** 背默：由 Grain products give us energy. 起；開題唔自動朗讀
    html:
      "Grain products give us energy. We need to eat enough " +
      "grain products such as rice, pasta and bread. Meat has lots of " +
      "protein, and protein is good for your muscles. However, don’t " +
      "eat too much meat because it can cause heart problems.",
    plain:
      "Grain products give us energy. We need to eat enough " +
      "grain products such as rice, pasta and bread. Meat has lots of " +
      "protein, and protein is good for your muscles. However, don’t " +
      "eat too much meat because it can cause heart problems.",
    sentences: [
      {
        id: "b-r1",
        text: "Grain products give us energy.",
        focus: null,
      },
      {
        id: "b-r2",
        text: "We need to eat enough grain products such as rice, pasta and bread.",
        focus: null,
      },
      {
        id: "b-r3",
        text: "Meat has lots of protein, and protein is good for your muscles.",
        focus: null,
      },
      {
        id: "b-r4",
        text: "However, don’t eat too much meat because it can cause heart problems.",
        focus: null,
      },
    ],
    focusPhrases: [],
  };

  const UNIT_U4 = {
    id: "4b-u4-balanced-diet",
    title: "4B U4 – A balanced diet",
    school: "慈幼葉漢千禧小學 Salesian Yip Hon Millennium Primary School",
    level: "P.4",
    version: "20261217d17",
    parts: {
      A: {
        id: "A",
        name: "Part A 詞語",
        weight: "20%",
        items: [
          { id: "a1", en: "salty food", zh: "" },
          { id: "a2", en: "sugary food", zh: "" },
          { id: "a3", en: "calcium", zh: "" },
          { id: "a4", en: "vegetables", zh: "" },
          { id: "a5", en: "grain products", zh: "" },
        ],
      },
      B: {
        id: "B",
        name: "Part B 篇章",
        weight: "60%",
        passages: [PART_B_PARAGRAPH, PART_B_RECITATION],
      },
      C: {
        id: "C",
        name: "Part C 動詞三式",
        weight: "20%",
        items: [
          {
            id: "c1",
            base: "drink",
            past: "drank",
            ing: "drinking",
            speakSet: "drink, drank, drinking",
          },
          {
            id: "c2",
            base: "choose",
            past: "chose",
            ing: "choosing",
            speakSet: "choose, chose, choosing",
          },
          {
            id: "c3",
            base: "give",
            past: "gave",
            ing: "giving",
            speakSet: "give, gave, giving",
          },
          {
            id: "c4",
            base: "keep",
            past: "kept",
            ing: "keeping",
            speakSet: "keep, kept, keeping",
          },
        ],
      },
    },
  };

  /** ~4–5 words per chunk for Part B listening */
  function chunkWords(text, maxWords) {
    maxWords = Math.max(3, Math.min(4, Number(maxWords) || 4));
    const words = String(text || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!words.length) return [];
    const out = [];
    for (let i = 0; i < words.length; i += maxWords) {
      out.push(words.slice(i, i + maxWords).join(" "));
    }
    if (out.length >= 2) {
      const lastWords = out[out.length - 1].split(/\s+/);
      const prevWords = out[out.length - 2].split(/\s+/);
      if (lastWords.length === 1 && prevWords.length < maxWords) {
        out[out.length - 2] = prevWords.concat(lastWords).join(" ");
        out.pop();
      }
    }
    return out;
  }

  /** Flatten unit into dictation quiz items */
  function buildQuizItems(unit, opts) {
    opts = opts || {};
    const parts = opts.parts || ["A", "B", "C", "D"];
    const bMode = opts.bMode || "sentence"; // "sentence" | "focus"
    const cMode = opts.cMode || "set"; // "set" | "forms"
    const out = [];

    if (parts.includes("A")) {
      unit.parts.A.items.forEach(function (it) {
        out.push({
          id: it.id,
          part: "A",
          type: "word",
          promptSpeak: it.en,
          answer: it.en,
          zh: it.zh || "",
          label: it.en,
        });
      });
    }

    if (parts.includes("B")) {
      unit.parts.B.passages.forEach(function (pass) {
        if (bMode === "focus") {
          var fflat = [];
          pass.focusPhrases.forEach(function (fp, i) {
            var parts = chunkWords(fp, 4);
            if (!parts.length) parts = [fp];
            parts.forEach(function (ch, ci) {
              fflat.push({
                id: pass.id + "-f" + i + "-w" + ci,
                part: "B",
                type: "phrase",
                promptSpeak: ch,
                answer: ch,
                zh: "",
                label: ch,
                hint: pass.label + (pass.beimo ? " · 背默" : " · 重點"),
                passageId: pass.id,
                wordChunkIndex: ci,
                wordChunkTotal: parts.length,
                beimo: !!pass.beimo,
              });
            });
          });
          fflat.forEach(function (it, idx) {
            it.chunkIndex = idx + 1;
            it.chunkTotal = fflat.length;
            out.push(it);
          });
        } else {
          // Split each sentence into ~4–5-word listen/write chunks
          var flat = [];
          pass.sentences.forEach(function (s, si) {
            var parts = chunkWords(s.text, 4);
            if (!parts.length) parts = [s.text];
            parts.forEach(function (ch, ci) {
              flat.push({
                id: s.id + "-w" + ci,
                part: "B",
                type: "word-chunk",
                promptSpeak: ch,
                answer: ch,
                zh: "",
                label: ch,
                hint:
                  pass.label +
                  (pass.beimo ? " · 背默" : "") +
                  (parts.length > 1 ? " · 句" + (si + 1) : ""),
                focus: ci === 0 ? s.focus : null,
                sentenceId: s.id,
                sentenceIndex: si + 1,
                passageId: pass.id,
                wordChunkIndex: ci,
                wordChunkTotal: parts.length,
                beimo: !!pass.beimo,
              });
            });
          });
          flat.forEach(function (it, idx) {
            it.chunkIndex = idx + 1;
            it.chunkTotal = flat.length;
            out.push(it);
          });
        }
      });
    }

    if (parts.includes("C")) {
      unit.parts.C.items.forEach(function (it) {
        if (cMode === "forms") {
          ["base", "past", "ing"].forEach(function (k) {
            const form = it[k];
            out.push({
              id: it.id + "-" + k,
              part: "C",
              type: "verb-form",
              promptSpeak: form,
              answer: form,
              zh: "",
              label: form,
              hint: it.base + " · " + k,
            });
          });
        } else {
          out.push({
            id: it.id,
            part: "C",
            type: "verb-set",
            promptSpeak: it.speakSet,
            answer: it.speakSet,
            // also accept "base past ing" without commas
            answers: [
              it.speakSet,
              it.base + " " + it.past + " " + it.ing,
              it.base + ", " + it.past + ", " + it.ing,
            ],
            zh: "",
            label: it.speakSet,
            hint: "Base / Past / -ing",
          });
        }
      });
    }

    if (parts.includes("D") && unit.parts.D && Array.isArray(unit.parts.D.items)) {
      unit.parts.D.items.forEach(function (it) {
        out.push({
          id: it.id,
          part: "D",
          type: "word",
          promptSpeak: it.en,
          answer: it.en,
          zh: it.zh || "",
          label: it.en,
        });
      });
    }

    return out;
  }

  /** Study cards for 温習 */
  function buildStudyCards(unit, parts) {
    parts = parts || ["A", "B", "C", "D"];
    const cards = [];

    if (parts.includes("A")) {
      unit.parts.A.items.forEach(function (it) {
        cards.push({
          id: it.id,
          part: "A",
          kind: "word",
          en: it.en,
          zh: it.zh || "",
          speak: it.en,
        });
      });
    }

    if (parts.includes("B")) {
      unit.parts.B.passages.forEach(function (pass) {
        pass.sentences.forEach(function (s, si) {
          var wparts = chunkWords(s.text, 4);
          if (!wparts.length) wparts = [s.text];
          wparts.forEach(function (ch, ci) {
            cards.push({
              id: s.id + "-study-w" + ci,
              part: "B",
              kind: "word-chunk",
              en: ch,
              zh:
                (pass.label || "Part B") +
                (pass.beimo ? " · 背默" : "") +
                " · 句 " +
                (si + 1) +
                " · 第 " +
                (ci + 1) +
                "／" +
                wparts.length +
                " 截",
              speak: ch,
              label: pass.label,
              sentenceId: s.id,
              sentenceIndex: si + 1,
              wordChunkIndex: ci,
              wordChunkTotal: wparts.length,
              focus: ci === 0 ? s.focus : null,
              beimo: !!pass.beimo,
              passageId: pass.id,
            });
          });
        });
      });
    }

    if (parts.includes("C")) {
      unit.parts.C.items.forEach(function (it) {
        cards.push({
          id: it.id,
          part: "C",
          kind: "verb",
          en: it.speakSet,
          zh: "原形／過去式／-ing",
          speak: it.speakSet,
          base: it.base,
          past: it.past,
          ing: it.ing,
        });
      });
    }

    if (parts.includes("D") && unit.parts.D && Array.isArray(unit.parts.D.items)) {
      unit.parts.D.items.forEach(function (it) {
        cards.push({
          id: it.id,
          part: "D",
          kind: "word",
          en: it.en,
          zh: it.zh || "",
          speak: it.en,
        });
      });
    }

    return cards;
  }

  function htmlWithUnderline(marked) {
    return String(marked || "")
      .replace(/\{u\}/g, '<u class="focus-u">')
      .replace(/\{\/u\}/g, "</u>");
  }

  /** Convert unit to editable paste lines for 管理範圍 */
  function unitToPasteLines(unit) {
    const lines = [];
    lines.push("# " + unit.title);
    lines.push("## Part A");
    unit.parts.A.items.forEach(function (it) {
      lines.push(it.en + (it.zh ? " | " + it.zh : ""));
    });
    lines.push("## Part B");
    unit.parts.B.passages.forEach(function (p) {
      lines.push(p.plain);
    });
    lines.push("## Part C");
    unit.parts.C.items.forEach(function (it) {
      lines.push(it.speakSet);
    });
    if (unit.parts.D && Array.isArray(unit.parts.D.items) && unit.parts.D.items.length) {
      lines.push("## Part D");
      unit.parts.D.items.forEach(function (it) {
        lines.push(it.en + (it.zh ? " | " + it.zh : ""));
      });
    }
    return lines.join("\n");
  }

  global.DictationData = {
    UNIT_U4: UNIT_U4,
    buildQuizItems: buildQuizItems,
    buildStudyCards: buildStudyCards,
    htmlWithUnderline: htmlWithUnderline,
    unitToPasteLines: unitToPasteLines,
    chunkWords: chunkWords,
  };
})(typeof window !== "undefined" ? window : globalThis);
