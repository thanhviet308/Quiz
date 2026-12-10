// General-purpose PDF Parser for Vietnamese & English MCQ banks (all subjects)
// Supports:
// 1. Question formats: "Câu 1.", "Câu 1:", "1.", "1)"
// 2. Option formats: "A.", "A)", "a.", "*A.", "A*."
// 3. Auto-detects correct answers via:
//    - PDF Highlight / Underline / Square annotations
//    - Word/Docs-exported colored background highlight rectangles
//    - Colored text (e.g. red/blue/green correct answer text)
//    - Bold-only correct option (when exactly 1 of 4 options is bold)
//    - Explicit markers (*A., A*., ✓, (Đúng))
//    - Trailing Answer Key section (ĐÁP ÁN / 1A 2B 3C...)

window.PdfQuizParser = (() => {
  const LETTERS = ["A", "B", "C", "D"];

  function isChromaticColor(r, g, b, minBrightness = 0.2) {
    if (r > 1 || g > 1 || b > 1) {
      r /= 255;
      g /= 255;
      b /= 255;
    }
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;
    return diff >= 0.14 && max >= minBrightness;
  }

  function isHighlightColor(r, g, b) {
    return isChromaticColor(r, g, b, 0.45);
  }

  function multiplyMatrix(m1, m2) {
    return [
      m1[0] * m2[0] + m1[2] * m2[1],
      m1[1] * m2[0] + m1[3] * m2[1],
      m1[0] * m2[2] + m1[2] * m2[3],
      m1[1] * m2[2] + m1[3] * m2[3],
      m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
      m1[1] * m2[4] + m1[3] * m2[5] + m1[5]
    ];
  }

  function transformPoint(m, x, y) {
    return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  }

  // Extract both drawn highlight rectangles AND colored-text Y positions from PDF operator list
  async function extractVisualMarkers(page) {
    const highlightRects = [];
    const coloredTextPoints = [];

    try {
      const opList = await page.getOperatorList();
      const OPS = window.pdfjsLib.OPS;
      let fillColor = [0, 0, 0];
      let ctm = [1, 0, 0, 1, 0, 0];
      let textMatrix = [1, 0, 0, 1, 0, 0];
      let lineMatrix = [1, 0, 0, 1, 0, 0];
      const stack = [];
      let pendingRects = [];

      for (let i = 0; i < opList.fnArray.length; i++) {
        const fn = opList.fnArray[i];
        const args = opList.argsArray[i];

        if (fn === OPS.save) {
          stack.push({ ctm: ctm.slice(), fillColor: fillColor.slice() });
        } else if (fn === OPS.restore) {
          const prev = stack.pop();
          if (prev) {
            ctm = prev.ctm;
            fillColor = prev.fillColor;
          }
          pendingRects = [];
        } else if (fn === OPS.transform) {
          ctm = multiplyMatrix(ctm, args);
        } else if (fn === OPS.setFillRGBColor) {
          fillColor = [args[0], args[1], args[2]];
        } else if (fn === OPS.setFillCMYKColor) {
          const [c, m, y, k] = args;
          fillColor = [(1 - c) * (1 - k), (1 - m) * (1 - k), (1 - y) * (1 - k)];
        } else if (fn === OPS.setFillGray) {
          fillColor = [args[0], args[0], args[0]];
        } else if (fn === OPS.beginText) {
          textMatrix = [1, 0, 0, 1, 0, 0];
          lineMatrix = [1, 0, 0, 1, 0, 0];
        } else if (fn === OPS.setTextMatrix) {
          textMatrix = args.slice();
          lineMatrix = args.slice();
        } else if (fn === OPS.moveText) {
          const move = [1, 0, 0, 1, args[0], args[1]];
          lineMatrix = multiplyMatrix(lineMatrix, move);
          textMatrix = lineMatrix.slice();
        } else if (fn === OPS.showText || fn === OPS.showSpacedText) {
          if (isChromaticColor(fillColor[0], fillColor[1], fillColor[2], 0.25)) {
            const combined = multiplyMatrix(ctm, textMatrix);
            coloredTextPoints.push({ x: combined[4], y: combined[5] });
          }
        } else if (fn === OPS.rectangle) {
          const [x, y, w, h] = args;
          const [x1, y1] = transformPoint(ctm, x, y);
          const [x2, y2] = transformPoint(ctm, x + w, y + h);
          pendingRects.push({
            x1: Math.min(x1, x2),
            y1: Math.min(y1, y2),
            x2: Math.max(x1, x2),
            y2: Math.max(y1, y2)
          });
        } else if (fn === OPS.constructPath) {
          const subOps = args[0] || [];
          const coords = args[1] || [];
          let ci = 0;
          for (let s = 0; s < subOps.length; s++) {
            const sop = subOps[s];
            if (sop === OPS.rectangle) {
              const x = coords[ci++];
              const y = coords[ci++];
              const w = coords[ci++];
              const h = coords[ci++];
              const [x1, y1] = transformPoint(ctm, x, y);
              const [x2, y2] = transformPoint(ctm, x + w, y + h);
              pendingRects.push({
                x1: Math.min(x1, x2),
                y1: Math.min(y1, y2),
                x2: Math.max(x1, x2),
                y2: Math.max(y1, y2)
              });
            } else if (sop === OPS.moveTo || sop === OPS.lineTo) {
              ci += 2;
            } else if (sop === OPS.curveTo) {
              ci += 6;
            } else if (sop === OPS.curveTo2 || sop === OPS.curveTo3) {
              ci += 4;
            }
          }
        } else if (fn === OPS.fill || fn === OPS.eoFill || fn === OPS.fillStroke || fn === OPS.eoFillStroke) {
          if (pendingRects.length > 0 && isHighlightColor(fillColor[0], fillColor[1], fillColor[2])) {
            for (const r of pendingRects) {
              const h = r.y2 - r.y1;
              const w = r.x2 - r.x1;
              if (h >= 5 && h <= 45 && w >= 15) {
                highlightRects.push(r);
              }
            }
          }
          pendingRects = [];
        } else if (fn === OPS.endPath || fn === OPS.stroke || fn === OPS.closeStroke) {
          pendingRects = [];
        }
      }
    } catch (_) {
      // Non-fatal fallback
    }

    return { highlightRects, coloredTextPoints };
  }

  async function extractAnnotationHighlightRects(page) {
    const rects = [];
    try {
      const annots = await page.getAnnotations();
      for (const a of annots) {
        if (!a.rect) continue;
        const sub = (a.subtype || "").toLowerCase();
        if (sub === "highlight" || sub === "square" || sub === "underline") {
          const [x1, y1, x2, y2] = a.rect;
          rects.push({
            x1: Math.min(x1, x2),
            y1: Math.min(y1, y2),
            x2: Math.max(x1, x2),
            y2: Math.max(y1, y2)
          });
        }
      }
    } catch (_) {
      // Non-fatal
    }
    return rects;
  }

  function boxesOverlap(a, b) {
    const xOverlap = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
    const yOverlap = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
    return xOverlap > 4 && yOverlap > 3;
  }

  function isBoldFont(page, fontName, styles) {
    if (!fontName) return false;
    try {
      if (page.commonObjs && page.commonObjs.has(fontName)) {
        const fontObj = page.commonObjs.get(fontName);
        if (fontObj && fontObj.name && /bold|demi|heavy|black|\-bd\b/i.test(fontObj.name)) {
          return true;
        }
      }
    } catch (_) {
      // ignore
    }
    const st = styles && styles[fontName];
    if (st && st.fontFamily && /bold/i.test(st.fontFamily)) return true;
    return /bold/i.test(fontName);
  }

  function buildPageLines(page, textContent, highlightRects, coloredTextPoints) {
    const styles = textContent.styles || {};
    const items = textContent.items
      .filter((it) => it.str && it.str.trim().length > 0)
      .map((it) => {
        const tx = it.transform;
        const x = tx[4];
        const y = tx[5];
        const h = Math.abs(tx[3]) || it.height || 11;
        const w = it.width || it.str.length * (h * 0.5);
        const box = { x1: x, y1: y - h * 0.2, x2: x + w, y2: y + h * 1.0 };
        const highlighted = highlightRects.some((hr) => boxesOverlap(box, hr));
        const colored = coloredTextPoints.some(
          (pt) => Math.abs(pt.y - y) <= 4.5 && pt.x >= x - 8 && pt.x <= x + w + 8
        );
        const bold = isBoldFont(page, it.fontName, styles);
        return { str: it.str, x, y, h, w, highlighted, colored, bold };
      });

    items.sort((a, b) => {
      if (Math.abs(a.y - b.y) <= 4) return a.x - b.x;
      return b.y - a.y;
    });

    const lines = [];
    for (const item of items) {
      const len = item.str.trim().length;
      const last = lines[lines.length - 1];
      if (last && Math.abs(last.y - item.y) <= 4.5) {
        const gap = item.x - last.endX;
        const sep = gap > 2.5 ? " " : "";
        last.text += sep + item.str;
        last.endX = Math.max(last.endX, item.x + item.w);
        if (item.highlighted) last.highlightedChars += len;
        if (item.colored) last.coloredChars += len;
        if (item.bold) last.boldChars += len;
        last.totalChars += len;
      } else {
        lines.push({
          y: item.y,
          endX: item.x + item.w,
          text: item.str,
          highlightedChars: item.highlighted ? len : 0,
          coloredChars: item.colored ? len : 0,
          boldChars: item.bold ? len : 0,
          totalChars: len
        });
      }
    }

    return lines.map((l) => ({
      text: l.text.replace(/\s+/g, " ").trim(),
      highlighted: l.totalChars > 0 && l.highlightedChars / l.totalChars >= 0.35,
      colored: l.totalChars > 0 && l.coloredChars / l.totalChars >= 0.35,
      bold: l.totalChars > 0 && l.boldChars / l.totalChars >= 0.6
    }));
  }

  function parseAnswerKeyText(rawText, totalCount) {
    const map = {};
    if (!rawText || !rawText.trim()) return map;
    const text = rawText.trim();

    const pairRegex = /(?:câu\s*)?(\d{1,4})\s*[\.\-\:\)\/]?\s*([A-Da-d])(?![A-Za-zÀ-ỹ])/g;
    let match;
    let foundPairs = 0;
    while ((match = pairRegex.exec(text)) !== null) {
      const num = parseInt(match[1], 10);
      const letterIdx = LETTERS.indexOf(match[2].toUpperCase());
      if (num >= 1 && letterIdx !== -1) {
        map[num] = letterIdx;
        foundPairs++;
      }
    }
    if (foundPairs > 0) return map;

    const cleaned = text.replace(/[\s,;|\-\r\n]+/g, "").toUpperCase();
    if (/^[A-D]+$/.test(cleaned)) {
      for (let i = 0; i < cleaned.length && (!totalCount || i < totalCount); i++) {
        map[i + 1] = LETTERS.indexOf(cleaned[i]);
      }
    }
    return map;
  }

  function parseLinesToQuestions(allLines) {
    const questions = [];
    let currentQ = null;
    let currentOptIdx = -1;
    let answerKeyLines = [];
    let inAnswerKeySection = false;

    // Matches "Câu 1. ...", "Câu 1: ...", "Question 1. ...", or "1. ..." / "1) ..."
    const qStartRe = /^(?:(?:Câu|Cau|Question|Bài)\s*)?(\d{1,4})\s*[\.\:\)\-]\s+(.+)$/i;
    const optStartRe = /^(\*|[✓✔])?\s*([A-Da-d])\s*(\*)?\s*[\.\)\:\-]\s*(.+)$/;
    const keyHeaderRe = /^(?:ĐÁP ÁN|BẢNG ĐÁP ÁN|ANSWER KEY)\b/i;

    for (const lineObj of allLines) {
      const line = lineObj.text;
      if (!line) continue;

      if (keyHeaderRe.test(line)) {
        inAnswerKeySection = true;
        answerKeyLines.push(line);
        continue;
      }

      if (inAnswerKeySection) {
        answerKeyLines.push(line);
        continue;
      }

      const qMatch = line.match(qStartRe);
      if (qMatch) {
        const qNum = parseInt(qMatch[1], 10);
        // Avoid mis-parsing a year like "1945." inside a sentence as a question start
        const looksLikeQuestionNumber =
          /^(?:Câu|Cau|Question|Bài)/i.test(line) ||
          (qNum >= 1 && qNum <= 1000 && (!currentQ || currentQ.options.length >= 2 || qNum === currentQ.id + 1));

        if (looksLikeQuestionNumber) {
          if (currentQ && currentQ.options.length >= 2) {
            questions.push(currentQ);
          }
          currentQ = {
            id: qNum,
            question: qMatch[2].trim(),
            options: [],
            optHighlighted: [],
            optColored: [],
            optBold: [],
            markedAnswer: null
          };
          currentOptIdx = -1;
          continue;
        }
      }

      if (!currentQ) continue;

      const optMatch = line.match(optStartRe);
      if (optMatch && currentQ.options.length < 4) {
        const hasMarker = Boolean(optMatch[1] || optMatch[3]) || /\(đúng\)|✓|✔/i.test(optMatch[4]);
        const optText = optMatch[4].replace(/\s*\(đúng\)\s*$/i, "").replace(/[✓✔]/g, "").trim();
        currentOptIdx = currentQ.options.length;
        currentQ.options.push(optText);
        currentQ.optHighlighted.push(lineObj.highlighted);
        currentQ.optColored.push(lineObj.colored);
        currentQ.optBold.push(lineObj.bold);
        if (hasMarker) {
          currentQ.markedAnswer = currentOptIdx;
        }
        continue;
      }

      if (currentOptIdx >= 0) {
        currentQ.options[currentOptIdx] = (currentQ.options[currentOptIdx] + " " + line).trim();
        if (lineObj.highlighted) currentQ.optHighlighted[currentOptIdx] = true;
        if (lineObj.colored) currentQ.optColored[currentOptIdx] = true;
      } else {
        currentQ.question = (currentQ.question + " " + line).trim();
      }
    }

    if (currentQ && currentQ.options.length >= 2) {
      questions.push(currentQ);
    }

    const trailingKeyMap = parseAnswerKeyText(answerKeyLines.join(" "), questions.length);

    function uniqueTrueIndex(flags) {
      const hits = flags.map((f, i) => (f ? i : -1)).filter((i) => i !== -1);
      return hits.length === 1 ? hits[0] : null;
    }

    return questions.map((q, idx) => {
      let answer = null;

      if (q.markedAnswer !== null) {
        answer = q.markedAnswer;
      } else if (q.id in trailingKeyMap) {
        answer = trailingKeyMap[q.id];
      } else if (idx + 1 in trailingKeyMap) {
        answer = trailingKeyMap[idx + 1];
      } else {
        // Priority: highlight -> colored text (red/blue) -> bold-only option
        answer =
          uniqueTrueIndex(q.optHighlighted) ??
          uniqueTrueIndex(q.optColored) ??
          uniqueTrueIndex(q.optBold);
      }

      return {
        id: q.id || idx + 1,
        question: q.question,
        options: q.options,
        answer: answer !== null && answer < q.options.length ? answer : null
      };
    });
  }

  async function parsePdfFile(file, onProgress) {
    if (!window.pdfjsLib) {
      throw new Error("Không tải được thư viện pdf.js. Hãy kiểm tra kết nối mạng.");
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const allLines = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      if (onProgress) onProgress(pageNum, pdf.numPages);
      const page = await pdf.getPage(pageNum);
      const [textContent, annotRects, visual] = await Promise.all([
        page.getTextContent(),
        extractAnnotationHighlightRects(page),
        extractVisualMarkers(page)
      ]);
      const allHighlightRects = [...annotRects, ...visual.highlightRects];
      const pageLines = buildPageLines(page, textContent, allHighlightRects, visual.coloredTextPoints);
      allLines.push(...pageLines);
    }

    const questions = parseLinesToQuestions(allLines);
    const detectedCount = questions.filter((q) => q.answer !== null).length;

    return {
      fileName: file.name,
      pageCount: pdf.numPages,
      questions,
      detectedCount
    };
  }

  return {
    parsePdfFile,
    parseAnswerKeyText
  };
})();
