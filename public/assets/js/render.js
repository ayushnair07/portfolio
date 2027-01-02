(function () {
  const data = window.PORTFOLIO;
  if (!data) return;

  function isExternal(url) {
    return /^(https?:)?\/\//i.test(url);
  }

  function linkAttrs(url) {
    return isExternal(url) ? ' target="_blank" rel="noopener"' : "";
  }

  function primaryLink(links) {
    if (!links) return null;
    if (links.details) return { url: links.details, label: "View Project" };
    if (links.play) return { url: links.play, label: "View Project" };
    if (links.store) return { url: links.store, label: "View Project" };
    if (links.video) return { url: links.video, label: "Gameplay Video" };
    if (links.code) return { url: links.code, label: "View Project" };
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProjectCard(project) {
    const hasImage = Boolean(project.image);
    const links = project.links || {};
    const platformLinks = [
      links.browser ? { url: links.browser, label: "Browser" } : null,
      links.store ? { url: links.store, label: "Google Play" } : null,
      links.play ? { url: links.play, label: "App Store" } : null,
    ].filter(Boolean);
    const link = platformLinks.length ? null : primaryLink(project.links);
    const code = links.code;
    const summary = project.summary && project.summary.trim();

    const video = links.video;
    const videoMultiplayer = links.videoMultiplayer;
    const actions = [];
    platformLinks.forEach((item, index) => {
      const kind = index === 0 ? "btn-primary" : "btn-ghost";
      actions.push(
        `<a class="btn ${kind} btn-sm" href="${escapeHtml(item.url)}"${linkAttrs(item.url)}>${escapeHtml(item.label)}</a>`
      );
    });
    if (link) {
      actions.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(link.url)}"${linkAttrs(link.url)}>${escapeHtml(link.label)}</a>`
      );
    }
    if (video && (!link || link.url !== video)) {
      actions.push(
        `<a class="btn btn-ghost btn-sm" href="${escapeHtml(video)}" target="_blank" rel="noopener">Gameplay Video</a>`
      );
    }
    if (videoMultiplayer && videoMultiplayer !== video && (!link || link.url !== videoMultiplayer)) {
      actions.push(
        `<a class="btn btn-ghost btn-sm" href="${escapeHtml(videoMultiplayer)}" target="_blank" rel="noopener">Multiplayer Video</a>`
      );
    }
    if (code) {
      actions.push(
        `<a class="btn btn-icon" href="${escapeHtml(code)}" target="_blank" rel="noopener" title="Source code" aria-label="Source code">&lt;/&gt;</a>`
      );
    }

    const body = `
      <span class="project-pill">${escapeHtml(project.category || "Project")}</span>
      <h3>${escapeHtml(project.title)}</h3>
      <p class="stack">${escapeHtml(project.stack || "")}</p>
      ${summary ? `<p class="summary">${escapeHtml(summary)}</p>` : ""}
      ${actions.length ? `<div class="project-actions">${actions.join("")}</div>` : ""}
    `;

    if (hasImage) {
      return `
        <article class="project-card has-image">
          <div class="project-media">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" />
            <div class="project-body">${body}</div>
          </div>
        </article>
      `;
    }

    return `
      <article class="project-card no-image">
        <div class="project-body">${body}</div>
      </article>
    `;
  }

  function renderProjects(list, mountId, emptyMessage) {
    const el = document.getElementById(mountId);
    if (!el) return;

    if (!list || list.length === 0) {
      el.innerHTML = `<div class="empty-state">${escapeHtml(emptyMessage)}</div>`;
      return;
    }

    el.innerHTML = list.map(renderProjectCard).join("");
  }

  function renderSkills() {
    const el = document.getElementById("skills-grid");
    if (!el) return;

    el.innerHTML = data.skills
      .map((skill) => {
        const icon = skill.icon
          ? `<img src="${escapeHtml(skill.icon)}" alt="" width="24" height="24" loading="lazy" />`
          : "";
        return `
          <div class="skill-card">
            <div class="skill-icon"><span class="skill-badge">${icon}</span></div>
            <span>${escapeHtml(skill.label)}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderExperience() {
    const el = document.getElementById("experience-list");
    if (!el) return;

    el.innerHTML = data.experience
      .map((job) => {
        const title = job.url
          ? `<a href="${escapeHtml(job.url)}" target="_blank" rel="noopener">${escapeHtml(job.company)}</a>`
          : escapeHtml(job.company);
        const bullets = (job.bullets || [])
          .map((b) => `<li>${escapeHtml(b)}</li>`)
          .join("");
        return `
          <article class="timeline-item">
            <h3>${title}</h3>
            <p class="timeline-meta">${escapeHtml(job.location)} · ${escapeHtml(job.dates)}</p>
            <p class="timeline-role">${escapeHtml(job.role)}</p>
            <ul>${bullets}</ul>
          </article>
        `;
      })
      .join("");
  }

  function renderEducation() {
    const el = document.getElementById("education-list");
    if (!el) return;

    el.innerHTML = data.education
      .map((edu) => {
        const title = edu.url
          ? `<a href="${escapeHtml(edu.url)}" target="_blank" rel="noopener">${escapeHtml(edu.school)}</a>`
          : escapeHtml(edu.school);
        const courses = (edu.coursework || [])
          .map((c) => `<li>${escapeHtml(c)}</li>`)
          .join("");
        const meta = [edu.location, edu.dates].filter(Boolean).join(" · ");
        const result = edu.result
          ? `<p class="result">${escapeHtml(edu.result)}</p>`
          : "";
        return `
          <article class="edu-card">
            <h3>${title}</h3>
            <p class="degree">${escapeHtml(edu.degree)}</p>
            ${result}
            <p class="dates">${escapeHtml(meta)}</p>
            ${courses ? `<ul>${courses}</ul>` : ""}
          </article>
        `;
      })
      .join("");
  }

  function fillProfile() {
    const p = data.profile;
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText("hero-name", p.name);
    setText("hero-role", p.role);
    setText("hero-bio", p.bio);
    setText("hero-eligibility", p.eligibility || "");

    const photo = document.getElementById("hero-photo");
    if (photo) {
      photo.src = p.photo;
      photo.alt = p.name;
    }

    const logo = document.getElementById("logo-initials");
    if (logo) logo.textContent = p.initials;

    document.querySelectorAll("[data-email]").forEach((el) => {
      el.href = `mailto:${p.email}`;
      if (el.dataset.fill === "email") el.textContent = p.email;
    });
    document.querySelectorAll("[data-linkedin]").forEach((el) => {
      el.href = p.linkedin;
    });
    document.querySelectorAll("[data-github]").forEach((el) => {
      el.href = p.github;
    });

    const other = document.getElementById("other-work");
    if (other && data.otherWork) {
      other.innerHTML = `${escapeHtml(data.otherWork.text)} <a href="${escapeHtml(data.otherWork.url)}" target="_blank" rel="noopener">${escapeHtml(data.otherWork.label)}</a>.`;
    }
  }

  function setupNav() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        links.classList.toggle("is-open");
      });
      links.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => links.classList.remove("is-open"));
      });
    }

    const sections = ["home", "projects", "experience", "contact"];
    const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

    const onScroll = () => {
      const y = window.scrollY + 80;
      let current = "home";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      navAnchors.forEach((a) => {
        const href = a.getAttribute("href");
        a.classList.toggle("is-active", href === `#${current}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  fillProfile();
  renderSkills();
  renderProjects(
    data.unityProjects,
    "unity-projects",
    "Unity projects coming soon — add entries in assets/js/data.js."
  );
  renderProjects(
    data.cppProjects,
    "cpp-projects",
    "C++ and build-systems work in progress — including Jenkins CI experiments for build notifications and test automation. More case studies landing here soon."
  );
  renderExperience();
  renderEducation();
  setupNav();
})();
