(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = { category: "all", query: "" };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function externalLink(href, className, text) {
    const a = el("a", className, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const saved = localStorage.getItem("wspluta-theme");
    if (saved === "light") document.documentElement.setAttribute("data-theme", "light");

    const syncLabel = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.textContent = isLight ? "Dark theme" : "Light theme";
    };

    syncLabel();
    btn.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("wspluta-theme", "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("wspluta-theme", "light");
      }
      syncLabel();
    });
  }

  function renderMetrics() {
    const grid = document.getElementById("metrics-grid");
    if (!grid) return;
    grid.replaceChildren();
    data.metrics.forEach((m) => {
      const cell = el("div", "metric-cell");
      const val = el("span", "metric-value", m.value);
      val.id = "metric-" + m.id;
      const lbl = el("span", "metric-label", m.label);
      const det = el("span", "metric-detail", m.detail);
      det.id = "detail-" + m.id;
      cell.append(val, lbl, det);
      grid.appendChild(cell);
    });
  }

  function renderFeatured() {
    const leadBox = document.getElementById("featured-lead");
    const solutionsGrid = document.getElementById("solutions-grid");
    if (leadBox) {
      leadBox.replaceChildren(
        el("p", "section-kicker", data.featuredLead.eyebrow),
        el("h3", "", data.featuredLead.title),
        el("p", "", data.featuredLead.summary)
      );
      const row = el("div", "link-row");
      data.featuredLead.links.forEach((item) => {
        row.appendChild(externalLink(item.url, item.primary ? "btn btn-primary btn-sm" : "btn btn-sm", item.label));
      });
      leadBox.appendChild(row);
    }
    if (solutionsGrid) {
      solutionsGrid.replaceChildren();
      data.featuredSolutions.forEach((sol) => {
        const card = el("article", "solution-card");
        const top = el("div");
        top.append(
          el("span", "solution-tag", sol.tag),
          el("h3", "", sol.title),
          el("p", "", sol.summary)
        );
        card.append(top, externalLink(sol.url, "text-link", sol.cta + " →"));
        solutionsGrid.appendChild(card);
      });
    }
  }

  function renderImpactPrograms() {
    const grid = document.getElementById("impact-grid");
    if (!grid || !Array.isArray(data.impactPrograms)) return;
    grid.replaceChildren();
    data.impactPrograms.forEach((item) => {
      const card = el("article", "impact-card");
      const top = el("div", "impact-top");
      top.append(
        el("span", "solution-tag", item.tag),
        el("h3", "", item.title),
        el("p", "", item.summary)
      );
      const pills = el("ul", "impact-metric-row");
      (item.metrics || []).forEach((m) => pills.appendChild(el("li", "impact-pill", m)));
      card.append(top, pills);
      grid.appendChild(card);
    });
  }

  function renderRepositories() {
    const grid = document.getElementById("repo-grid");
    if (!grid) return;
    grid.replaceChildren();
    data.repositories.forEach((repo) => {
      const card = el("article", "repo-card");
      const top = el("div", "repo-top");
      const nameLink = externalLink(repo.url, "repo-name", repo.name);
      const stat = el("span", "repo-stat", repo.stars);
      if (repo.name === "oracle-devrel/oracle-ai-developer-hub") stat.id = "repo-stat-hub";
      top.append(nameLink, stat);

      const desc = el("p", "repo-desc", repo.description);
      const tags = el("ul", "tag-list");
      repo.tags.forEach((t) => tags.appendChild(el("li", "tag", t)));

      const body = el("div");
      body.append(top, desc);
      body.style.display = "grid";
      body.style.gridTemplateColumns = "minmax(0, 1fr)";
      body.style.minWidth = "0";
      body.style.gap = "0.75rem";
      card.append(body, tags);
      grid.appendChild(card);
    });
  }

  function matchesFilter(article) {
    if (state.category === "the-new-stack" && article.publication !== "The New Stack") return false;
    if (state.category === "agents" && article.category !== "agents") return false;
    if (state.category === "rag" && article.category !== "rag") return false;
    if (state.category === "medium" && article.category !== "medium") return false;
    if (!state.query) return true;
    const hay = `${article.title} ${article.summary} ${article.publication} ${article.date}`.toLowerCase();
    return hay.includes(state.query);
  }

  function renderArticles() {
    const list = document.getElementById("article-list");
    const empty = document.getElementById("articles-empty");
    const status = document.getElementById("articles-status");
    if (!list || !empty || !status) return;

    const filtered = data.articles.filter(matchesFilter);
    status.textContent = `Showing ${filtered.length} of ${data.articles.length} articles`;
    list.replaceChildren();

    if (filtered.length === 0) {
      list.hidden = true;
      empty.hidden = false;
      return;
    }

    list.hidden = false;
    empty.hidden = true;
    filtered.forEach((article) => {
      const li = el("li", "article-item");
      const meta = el("div", "article-meta");
      const badgeClass = article.isExternal ? "pub-badge pub-badge-external" : "pub-badge";
      meta.append(el("span", badgeClass, article.publication), el("span", "article-date", article.date));
      const link = externalLink(article.url, "article-title", article.title);
      const summary = el("p", "article-summary", article.summary);
      li.append(meta, link, summary);
      list.appendChild(li);
    });
  }

  function initArticleControls() {
    const buttons = document.querySelectorAll(".filter-btn[data-filter]");
    const search = document.getElementById("article-search");
    const reset = document.getElementById("reset-filters");

    const syncButtons = () => {
      buttons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === state.category));
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.filter || "all";
        syncButtons();
        renderArticles();
      });
    });

    if (search) {
      search.addEventListener("input", () => {
        state.query = search.value.trim().toLowerCase();
        renderArticles();
      });
    }

    if (reset) {
      reset.addEventListener("click", () => {
        state.category = "all";
        state.query = "";
        if (search) search.value = "";
        syncButtons();
        renderArticles();
        if (search) search.focus();
      });
    }
  }

  function renderTimeline() {
    const list = document.getElementById("timeline-list");
    if (!list) return;
    list.replaceChildren();
    data.timeline.forEach((item) => {
      const li = el("li", "timeline-item");
      const head = el("div", "timeline-head");
      const roleEl = el("h3", "timeline-role", item.role + " · ");
      roleEl.appendChild(el("span", "timeline-company", item.company));
      const periodEl = el("span", "timeline-period", `${item.period} · ${item.location}`);
      head.append(roleEl, periodEl);

      const bullets = el("ul", "timeline-bullets");
      item.highlights.forEach((h) => bullets.appendChild(el("li", "", h)));
      li.append(head, bullets);
      list.appendChild(li);
    });
  }

  function renderFeaturedReel() {
    const panel = document.getElementById("featured-reel");
    const reel = data.featuredReel;
    if (!panel || !reel) return;

    const wrap = el("div", "reel-frame-wrap");
    const iframe = document.createElement("iframe");
    iframe.className = "reel-iframe";
    iframe.src = reel.videoId
      ? `https://www.youtube-nocookie.com/embed/${reel.videoId}?rel=0&modestbranding=1`
      : `https://www.youtube-nocookie.com/embed/videoseries?list=${reel.playlistId}&rel=0&modestbranding=1`;
    iframe.title = reel.title;
    iframe.loading = "lazy";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    wrap.appendChild(iframe);

    const content = el("div", "reel-content");
    if (reel.eyebrow) content.appendChild(el("p", "section-kicker", reel.eyebrow));
    content.appendChild(el("h3", "", reel.title));
    if (reel.summary) content.appendChild(el("p", "", reel.summary));
    if (Array.isArray(reel.highlights) && reel.highlights.length > 0) {
      const ul = el("ul", "reel-list");
      reel.highlights.forEach((h) => ul.appendChild(el("li", "", h)));
      content.appendChild(ul);
    }

    panel.replaceChildren(wrap, content);
  }

  function renderVideos() {
    const grid = document.getElementById("video-grid");
    if (!grid || !Array.isArray(data.videos)) return;
    grid.replaceChildren();
    data.videos.forEach((video) => {
      const card = el("article", "video-card");

      const thumbLink = externalLink(video.url, "video-thumb-wrap");
      thumbLink.setAttribute(
        "aria-label",
        video.thumbnailUrl ? `Open ${video.title}` : `Watch ${video.title} on YouTube`
      );
      const img = document.createElement("img");
      img.className = "video-thumb";
      img.src = video.thumbnailUrl || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
      img.alt = `${video.title} preview`;
      img.loading = "lazy";
      const badge = el("span", "video-play-badge", video.badge || "▶ Watch");
      thumbLink.append(img, badge);

      const body = el("div", "video-body");
      const meta = el("div", "video-meta");
      meta.append(el("span", "video-tag", video.tag), el("span", "video-date", video.date));
      const titleLink = externalLink(video.url, "video-title", video.title);
      const channel = el("p", "video-channel", video.channel);
      body.append(meta, titleLink, channel);

      card.append(thumbLink, body);
      grid.appendChild(card);
    });
  }

  function refreshLiveGitHubStats() {
    fetch("https://api.github.com/repos/oracle-devrel/oracle-ai-developer-hub")
      .then((res) => (res.ok ? res.json() : null))
      .then((repo) => {
        if (!repo || typeof repo.stargazers_count !== "number") return;
        const stars = repo.stargazers_count.toLocaleString("en-US");
        const forks = repo.forks_count.toLocaleString("en-US");
        const metricVal = document.getElementById("metric-hub-stars");
        const metricDet = document.getElementById("detail-hub-stars");
        const repoStat = document.getElementById("repo-stat-hub");
        if (metricVal) metricVal.textContent = `${stars} ★`;
        if (metricDet) metricDet.textContent = `${forks} forks · 317 oracle-devrel repos · 1,135 followers`;
        if (repoStat) repoStat.textContent = `${stars} ★ · ${forks} forks`;
      })
      .catch(() => {});
  }

  initTheme();
  renderMetrics();
  renderFeatured();
  renderImpactPrograms();
  renderRepositories();
  renderFeaturedReel();
  renderVideos();
  renderArticles();
  initArticleControls();
  renderTimeline();
  refreshLiveGitHubStats();
})();
