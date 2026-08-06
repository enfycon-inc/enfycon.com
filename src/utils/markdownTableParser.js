/**
 * Parses raw Markdown table syntax embedded in HTML strings or plain text
 * and converts them into clean, accessible, styled HTML <table> structures.
 */

export function parseMarkdownTablesInHtml(html) {
  if (!html || typeof html !== "string") return html;

  // Pre-process: Replace HTML entity dashes and Unicode em/en-dashes with standard hyphens '-'
  let processed = html
    .replace(/&#8212;|&#8211;|&mdash;|&ndash;|—|–/g, "-")
    .replace(/<br\s*\/?>/gi, "\n");

  // Regex pattern matching markdown table separator row, e.g. |---|---| or |:---|:---:|---:|
  const separatorPattern = /\|(?:\s*:?-{2,}:?\s*\|)+/;

  if (!separatorPattern.test(processed)) {
    return html;
  }

  // Helper to convert table lines array into HTML <table> structure
  const convertLinesToTableHtml = (lines) => {
    if (!lines || lines.length < 2) return null;

    // Find separator row index
    const sepIndex = lines.findIndex((l) => separatorPattern.test(l));
    if (sepIndex <= 0) return null;

    const headerLine = lines[sepIndex - 1];
    const sepLine = lines[sepIndex];
    const bodyLines = lines.slice(sepIndex + 1);

    const parseRowCells = (rowStr) => {
      let str = rowStr.trim();
      if (str.startsWith("|")) str = str.slice(1);
      if (str.endsWith("|")) str = str.slice(0, -1);
      return str.split("|").map((cell) => cell.trim());
    };

    const headers = parseRowCells(headerLine);
    const alignments = parseRowCells(sepLine).map((col) => {
      const trimmed = col.trim();
      if (trimmed.startsWith(":") && trimmed.endsWith(":")) return "center";
      if (trimmed.endsWith(":")) return "right";
      return "left";
    });

    const formatCellContent = (content) => {
      if (!content) return "";

      // Convert Markdown links [text](url) -> <a href="url">text</a>
      let formatted = content.replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer" class="table-link">$1</a>'
      );

      // Convert raw URLs or domain names (e.g. openai.com or https://...) if not already linked
      const trimmed = formatted.trim();
      if (
        !trimmed.includes(" ") &&
        !trimmed.startsWith("<a") &&
        /^(https?:\/\/|[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/[^\s]*)?)$/i.test(trimmed)
      ) {
        const url = trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
        formatted = `<a href="${url}" target="_blank" rel="noopener noreferrer" class="table-link">${trimmed}</a>`;
      }

      return formatted;
    };

    let tableHtml = `<div class="table-responsive my-4"><table class="wp-content-table"><thead><tr>`;
    headers.forEach((h, i) => {
      const align = alignments[i] || "left";
      tableHtml += `<th style="text-align: ${align}">${formatCellContent(h)}</th>`;
    });
    tableHtml += `</tr></thead><tbody>`;

    bodyLines.forEach((bLine) => {
      if (!bLine || !bLine.includes("|")) return;

      const cells = parseRowCells(bLine);
      if (cells.length === 0 || (cells.length === 1 && cells[0] === "")) return;

      tableHtml += `<tr>`;
      headers.forEach((_, i) => {
        const align = alignments[i] || "left";
        const cellVal = cells[i] || "";
        tableHtml += `<td style="text-align: ${align}">${formatCellContent(cellVal)}</td>`;
      });
      tableHtml += `</tr>`;
    });

    tableHtml += `</tbody></table></div>`;
    return tableHtml;
  };

  // Step 1: Process <p> tags containing markdown tables
  processed = processed.replace(/<p>(.*?)<\/p>/gis, (match, pContent) => {
    if (!separatorPattern.test(pContent)) return match;

    const firstPipeIdx = pContent.indexOf("|");
    let introText = "";
    let tablePart = pContent;

    if (firstPipeIdx > 0) {
      introText = pContent.slice(0, firstPipeIdx).trim();
      tablePart = pContent.slice(firstPipeIdx).trim();
    }

    const rawLines = tablePart
      .replace(/\|\s*\|/g, "|\n|")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const tableHtml = convertLinesToTableHtml(rawLines);
    if (tableHtml) {
      const prefixHtml = introText ? `<p>${introText}</p>` : "";
      return `${prefixHtml}${tableHtml}`;
    }

    return match;
  });

  // Step 2: Handle any remaining un-wrapped or loose line markdown tables in the content
  if (separatorPattern.test(processed) && !processed.includes("<table")) {
    const lines = processed.split("\n");
    let tableLines = [];
    let inTable = false;
    let output = [];

    lines.forEach((line) => {
      if (line.includes("|")) {
        inTable = true;
        const expanded = line.replace(/\|\s*\|/g, "|\n|").split("\n");
        tableLines.push(...expanded);
      } else {
        if (inTable) {
          const tHtml = convertLinesToTableHtml(tableLines);
          if (tHtml) {
            output.push(tHtml);
          } else {
            output.push(...tableLines);
          }
          tableLines = [];
          inTable = false;
        }
        output.push(line);
      }
    });

    if (inTable && tableLines.length > 0) {
      const tHtml = convertLinesToTableHtml(tableLines);
      if (tHtml) {
        output.push(tHtml);
      } else {
        output.push(...tableLines);
      }
    }

    processed = output.join("\n");
  }

  return processed;
}
