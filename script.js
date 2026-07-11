const datasets = {
  overall: {
    caption:
      "Best-of-N credits count each task winner over seven stacks; ties are split. GeoMean is computed over each stack's valid tasks.",
    columns: ["Rank", "Agent configuration", "Best-of-N", "GeoMean", "Signal"],
    rows: [
      {
        rank: "1",
        name: "OpenCode + GPT-5.5",
        sub: "thinking effort: xhigh",
        best: "4",
        value: "9.2x",
        pct: 93,
        signal: "Most shared-cell GPT wins",
      },
      {
        rank: "2",
        name: "Codex + GPT-5.5",
        sub: "thinking effort: xhigh",
        best: "4",
        value: "8.2x",
        pct: 83,
        signal: "Ties for most task wins",
      },
      {
        rank: "3",
        name: "OpenCode + Opus-4.7",
        sub: "thinking effort: max",
        best: "2.5",
        value: "7.4x",
        pct: 75,
        signal: "Higher Opus GeoMean",
      },
      {
        rank: "4",
        name: "Claude Code + Opus-4.7",
        sub: "thinking effort: max",
        best: "1.5",
        value: "6.7x",
        pct: 68,
        signal: "Wins selected workloads",
      },
      {
        rank: "5",
        name: "OpenCode + GLM-5.1",
        sub: "10 valid tasks",
        best: "0",
        value: "9.9x",
        pct: 100,
        signal: "High valid-cell GeoMean, no task wins",
      },
      {
        rank: "6",
        name: "OpenCode + Kimi-K2.6",
        sub: "single-run profile",
        best: "0",
        value: "5.7x",
        pct: 58,
        signal: "Moderate verified gains",
      },
      {
        rank: "7",
        name: "OpenCode + DeepSeek-V4 Pro",
        sub: "thinking effort: max",
        best: "0",
        value: "3.1x",
        pct: 31,
        signal: "Lower verified profile",
      },
    ],
  },
  gpt: {
    caption:
      "Same LLM, different agent framework. GeoMeans use the 11 shared completed tasks; T9 is excluded from the OpenCode + GPT calculation.",
    columns: ["Task", "OpenCode + GPT-5.5", "Codex + GPT-5.5", "Winner", "Delta"],
    rows: [
      ["T1_build_perf", "1.211x", "1.119x", "OpenCode", 8],
      ["T2_math_dispatch", "13.501x", "15.292x", "Codex", 12],
      ["T3_data_engine", "2.022x", "2.286x", "Codex", 12],
      ["T4_image_processing", "12.407x", "10.352x", "OpenCode", 17],
      ["T5_data_engine", "11.149x", "2.967x", "OpenCode", 73],
      ["T6_query_engine", "14.099x", "17.531x", "Codex", 20],
      ["T7_index_scanner", "21.111x", "14.519x", "OpenCode", 31],
      ["T8_ml_runtime", "13.154x", "11.450x", "OpenCode", 13],
      ["T10_sparse_solver", "12.146x", "13.100x", "Codex", 7],
      ["T11_text_processor", "11.857x", "10.272x", "OpenCode", 13],
      ["T12_graph_traversal", "15.852x", "13.477x", "OpenCode", 15],
    ],
  },
  opus: {
    caption:
      "Same Opus-4.7 backbone, different coding-agent framework. OpenCode wins six rows, Claude Code wins five, with one tie.",
    columns: ["Task", "OpenCode + Opus-4.7", "Claude Code + Opus-4.7", "Winner", "Delta"],
    rows: [
      ["T1_build_perf", "1.280x", "1.220x", "OpenCode", 5],
      ["T2_math_dispatch", "8.033x", "6.500x", "OpenCode", 19],
      ["T3_data_engine", "1.684x", "1.243x", "OpenCode", 26],
      ["T4_image_processing", "4.311x", "10.688x", "Claude Code", 60],
      ["T5_data_engine", "16.003x", "23.196x", "Claude Code", 31],
      ["T6_query_engine", "12.575x", "11.060x", "OpenCode", 12],
      ["T7_index_scanner", "6.749x", "10.695x", "Claude Code", 37],
      ["T8_ml_runtime", "4.993x", "12.981x", "Claude Code", 62],
      ["T9_climate_model", "15.931x", "15.931x", "Tie", 0],
      ["T10_sparse_solver", "12.283x", "9.199x", "OpenCode", 25],
      ["T11_text_processor", "23.472x", "1.037x", "OpenCode", 96],
      ["T12_graph_traversal", "12.506x", "13.618x", "Claude Code", 8],
    ],
  },
  relay: {
    caption:
      "Two-round relay pilot. R2 improves over the corresponding independent R1 score in all eight tested sequences.",
    columns: ["Task", "Relay sequence", "R1", "R2", "R2/R1"],
    rows: [
      ["T5", "codex-gpt -> cc-opus", "1.57x", "3.90x", "2.48x"],
      ["T5", "cc-opus -> codex-gpt", "1.65x", "2.22x", "1.35x"],
      ["T5", "codex-gpt -> codex-gpt", "1.80x", "2.07x", "1.15x"],
      ["T5", "cc-opus -> cc-opus", "2.39x", "3.29x", "1.38x"],
      ["T8", "codex-gpt -> cc-opus", "10.76x", "15.28x", "1.42x"],
      ["T8", "cc-opus -> codex-gpt", "10.39x", "10.57x", "1.02x"],
      ["T8", "codex-gpt -> codex-gpt", "7.78x", "9.34x", "1.20x"],
      ["T8", "cc-opus -> cc-opus", "9.60x", "17.14x", "1.79x"],
    ],
  },
};

const tableHead = document.querySelector("#table-head");
const tableBody = document.querySelector("#table-body");
const tableCaption = document.querySelector("#table-caption");
const tabs = [...document.querySelectorAll(".tab")];
const navToggle = document.querySelector(".nav-toggle");

function renderOverall(view) {
  const data = datasets[view];
  tableHead.innerHTML = `<tr>${data.columns.map((column) => `<th>${column}</th>`).join("")}</tr>`;
  tableBody.innerHTML = data.rows
    .map(
      (row) => `
        <tr>
          <td class="rank">${row.rank}</td>
          <td>
            <span class="stack-name">${row.name}</span>
            <span class="subtext">${row.sub}</span>
          </td>
          <td>${row.best}</td>
          <td class="bar-cell">
            <div class="bar-wrap" aria-hidden="true">
              <div class="bar-fill" data-width="${row.pct}"></div>
            </div>
            <span class="bar-value">${row.value}</span>
          </td>
          <td>${row.signal}</td>
        </tr>
      `
    )
    .join("");
}

function renderComparison(view) {
  const data = datasets[view];
  tableHead.innerHTML = `<tr>${data.columns.map((column) => `<th>${column}</th>`).join("")}</tr>`;
  tableBody.innerHTML = data.rows
    .map((row) => {
      const delta = Number(row[4]);
      const deltaWidth = Math.min(Math.max(delta, 4), 100);
      return `
        <tr>
          <td class="stack-name">${row[0]}</td>
          <td>${row[1]}</td>
          <td>${row[2]}</td>
          <td><span class="winner">${row[3]}</span></td>
          <td class="bar-cell">
            <div class="bar-wrap" aria-hidden="true">
              <div class="bar-fill" data-width="${deltaWidth}"></div>
            </div>
            <span class="bar-value">${delta}%</span>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderRelay(view) {
  const data = datasets[view];
  tableHead.innerHTML = `<tr>${data.columns.map((column) => `<th>${column}</th>`).join("")}</tr>`;
  tableBody.innerHTML = data.rows
    .map((row) => {
      const ratio = Number(row[4].replace("x", ""));
      const ratioWidth = Math.min(Math.round((ratio / 2.5) * 100), 100);
      return `
        <tr>
          <td class="rank">${row[0]}</td>
          <td class="stack-name">${row[1]}</td>
          <td>${row[2]}</td>
          <td>${row[3]}</td>
          <td class="bar-cell">
            <div class="bar-wrap" aria-hidden="true">
              <div class="bar-fill" data-width="${ratioWidth}"></div>
            </div>
            <span class="bar-value">${row[4]}</span>
          </td>
        </tr>
      `;
    })
    .join("");
}

function animateBars() {
  requestAnimationFrame(() => {
    document.querySelectorAll(".bar-fill").forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });
}

function renderTable(view) {
  if (view === "overall") {
    renderOverall(view);
  } else if (view === "relay") {
    renderRelay(view);
  } else {
    renderComparison(view);
  }

  tableCaption.textContent = datasets[view].caption;
  animateBars();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((candidate) => {
      const selected = candidate === tab;
      candidate.classList.toggle("active", selected);
      candidate.setAttribute("aria-selected", String(selected));
    });
    renderTable(tab.dataset.view);
  });
});

navToggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

renderTable("overall");
