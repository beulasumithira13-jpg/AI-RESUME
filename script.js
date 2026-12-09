(() => {
  "use strict";
  const studio = window.RESUME_STUDIO;
  const sample = studio.sample;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const fields = ["name", "role", "email", "phone", "location", "summary", "experience", "education", "skills", "projects", "certifications"];
  const inputFor = field => $(`#resume-${field}`);
  document.title = "AI Resume Studio — Create your resume";
  $("#footer-year").textContent = new Date().getFullYear();

  function readForm() {
    return Object.fromEntries(fields.map(field => [field, inputFor(field).value.trim()]));
  }
  function fillForm(resume) {
    fields.forEach(field => { if (typeof resume[field] === "string") inputFor(field).value = resume[field]; });
  }
  function setPreviewText(id, value, fallback) {
    const el = $(`#${id}`);
    el.textContent = value || fallback;
    const block = el.closest(".resume-block");
    if (block) block.classList.toggle("is-empty", !value);
  }
  function renderPreview(resume) {
    $("#preview-name").textContent = resume.name || "Your Name";
    $("#preview-role").textContent = resume.role || "";
    $("#preview-role").hidden = !resume.role;
    const contact = [resume.email, resume.phone, resume.location].filter(Boolean).join(" · ");
    $("#preview-contact").textContent = contact;
    $("#preview-contact").hidden = !contact;
    setPreviewText("preview-summary", resume.summary, "");
    setPreviewText("preview-experience", resume.experience, "");
    setPreviewText("preview-education", resume.education, "");
    setPreviewText("preview-skills", resume.skills, "");
    setPreviewText("preview-projects", resume.projects, "");
    setPreviewText("preview-certifications", resume.certifications, "");
  }
  fillForm(sample);
  renderPreview(sample);
  const preview = $("#resume-preview");
  const resumeStack = $(".resume-stack");
  let flipTimer;
  function playResumeFlip() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearTimeout(flipTimer);
    preview.style.transform = "";
    preview.classList.remove("is-generating");
    void preview.offsetWidth;
    preview.classList.add("is-generating");
    flipTimer = window.setTimeout(() => preview.classList.remove("is-generating"), 900);
  }
  preview.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || preview.classList.contains("is-generating") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = preview.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5-y)*4, rotateY = (x-0.5)*5;
    preview.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(3px)`;
    resumeStack.style.setProperty("--stack-x", `${rotateX}deg`); resumeStack.style.setProperty("--stack-y", `${rotateY}deg`);
  });
  preview.addEventListener("pointerleave", () => { preview.style.transform = ""; resumeStack.style.removeProperty("--stack-x"); resumeStack.style.removeProperty("--stack-y"); });
  preview.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = preview.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5-y)*2, rotateY = (x-0.5)*2.5;
    preview.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(.995)`;
    resumeStack.style.setProperty("--stack-x", `${rotateX}deg`); resumeStack.style.setProperty("--stack-y", `${rotateY}deg`);
  });
  preview.addEventListener("pointerup", event => {
    if (event.pointerType === "touch") window.setTimeout(() => {
      preview.style.transform = ""; resumeStack.style.removeProperty("--stack-x"); resumeStack.style.removeProperty("--stack-y");
    }, 180);
  });
  const constellation = $(".resume-constellation");
  constellation.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = constellation.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
    constellation.style.setProperty("--core-x", `${(0.5-y)*24}deg`);
    constellation.style.setProperty("--core-y", `${(x-0.5)*28}deg`);
  });
  constellation.addEventListener("pointerleave", () => {
    constellation.style.removeProperty("--core-x"); constellation.style.removeProperty("--core-y");
  });
  constellation.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    constellation.classList.add("is-touched");
    window.setTimeout(() => constellation.classList.remove("is-touched"), 720);
  });

  const navButton = $("#menu-toggle"), nav = $("#nav-links");
  navButton.addEventListener("click", () => {
    const expanded = navButton.getAttribute("aria-expanded") === "true";
    navButton.setAttribute("aria-expanded", String(!expanded));
    navButton.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
    nav.classList.toggle("is-open", !expanded);
  });
  $$("#nav-links a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open"); navButton.setAttribute("aria-expanded", "false"); navButton.setAttribute("aria-label", "Open menu");
  }));

  const intro = $("#intro"), app = $("#portfolio"), card = $("#business-card"), back = $("#back-card");
  let opened = false;
  function openStudio() {
    if (opened) return;
    opened = true; card.classList.add("card-opening"); intro.classList.add("is-opening");
    window.setTimeout(() => {
      app.classList.add("is-visible"); app.setAttribute("aria-hidden", "false"); back.classList.add("is-visible");
      $("#builder").scrollIntoView({ behavior: "auto" });
    }, 360);
    window.setTimeout(() => { intro.style.display = "none"; }, 900);
  }
  function closeStudio() {
    if (!opened) return;
    opened = false; app.classList.remove("is-visible"); app.setAttribute("aria-hidden", "true"); back.classList.remove("is-visible");
    window.setTimeout(() => {
      intro.style.display = "flex"; intro.classList.remove("is-opening"); card.classList.remove("card-opening");
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 80);
  }
  card.addEventListener("click", openStudio); back.addEventListener("click", closeStudio);
  card.addEventListener("pointermove", event => {
    if (event.pointerType === "touch" || opened) return;
    const rect = card.getBoundingClientRect(), x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
    card.style.animation = "none"; card.style.transform = `perspective(1000px) rotateX(${(0.5-y)*12}deg) rotateY(${(x-0.5)*15}deg) translateY(-5px)`;
  });
  card.addEventListener("pointerleave", () => { card.style.animation = ""; card.style.transform = ""; });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && opened) closeStudio(); });

  const form = $("#resume-form"), formStatus = $("#form-status");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    renderPreview(readForm());
    playResumeFlip();
    formStatus.textContent = "Resume formatted from the details you provided. Review and edit the preview before downloading.";
    $("#preview-status").textContent = "Resume updated. Click any text in the preview to edit it.";
  });
  $("#clear-form").addEventListener("click", () => {
    form.reset(); renderPreview(Object.fromEntries(fields.map(field => [field, ""])));
    $("#preview-name").textContent = "Your Name";
    formStatus.textContent = "Details cleared. Add your own information; no sample facts will be added.";
    $("#import-status").textContent = "We’ll only organize the text you provide; nothing is added or assumed.";
  });

  const sectionAliases = {
    summary: "summary|profile|objective|professional summary|about",
    experience: "experience|work experience|professional experience|employment|work history",
    education: "education|academic background|qualifications",
    skills: "skills|core skills|technical skills|expertise",
    projects: "projects|selected projects|personal projects",
    certifications: "certifications|certificates|licenses|licences"
  };
  $("#import-resume").addEventListener("click", () => {
    const raw = $("#paste-resume").value.trim();
    if (!raw) { $("#import-status").textContent = "Paste your resume above first."; return; }
    const lines = raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    const extracted = {};
    const email = raw.match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/);
    const phone = raw.match(/(?:\+?\d[\d().\s-]{7,}\d)/);
    if (email) extracted.email = email[0];
    if (phone) extracted.phone = phone[0].trim();
    let current = "", sectionCount = 0, header = [];
    for (const line of lines) {
      let matched = false;
      for (const [field, alias] of Object.entries(sectionAliases)) {
        const pattern = new RegExp(`^(?:${alias})\\s*:?\\s*$`, "i");
        if (pattern.test(line)) { current = field; extracted[current] ||= ""; sectionCount++; matched = true; break; }
      }
      if (matched) continue;
      if (current) extracted[current] = extracted[current] ? `${extracted[current]}\n${line}` : line;
      else if (header.length < 2 && (!email || !line.includes(email[0])) && (!phone || !line.includes(phone[0]))) header.push(line);
    }
    if (header[0] && !extracted.name) extracted.name = header[0];
    if (header[1] && !extracted.role) extracted.role = header[1];
    if (!sectionCount && !email && !phone && header.length < 2) {
      $("#import-status").textContent = "Couldn’t identify resume sections or contact details. Add headings such as Experience, Education, and Skills, or enter details in the form.";
      return;
    }
    fillForm(extracted);
    $("#import-status").textContent = `Organized the text you pasted${sectionCount ? ` into ${sectionCount} labeled section${sectionCount === 1 ? "" : "s"}` : ""}. Review the fields, then generate your resume.`;
  });

  $("#copy-resume").addEventListener("click", async () => {
    const text = preview.innerText.trim();
    try {
      await navigator.clipboard.writeText(text);
      $("#preview-status").textContent = "Resume copied to your clipboard.";
    } catch {
      const range = document.createRange(); range.selectNodeContents(preview);
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      $("#preview-status").textContent = "Clipboard access is unavailable. Resume text is selected; copy it with Ctrl+C or ⌘C.";
    }
  });
  const escapeHTML = text => text.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  $("#download-resume").addEventListener("click", () => {
    const text = preview.innerText.trim();
    if (!text) { $("#preview-status").textContent = "Add resume details before downloading."; return; }
    const safeText = escapeHTML(text).replace(/\r?\n/g, "<br>");
    const documentText = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHTML($("#preview-name").innerText)} — Resume</title><style>body{font:11pt/1.55 Arial,sans-serif;color:#25231f;max-width:760px;margin:48px auto;padding:0 34px}main{white-space:normal}h1{font:600 25pt Georgia,serif;text-align:center;margin:0 0 8px}hr{border:0;border-top:1px solid #b89b64;margin:18px 0}@media print{body{margin:0 auto;padding:0 12mm}}</style></head><body><main>${safeText}</main></body></html>`;
    const blob = new Blob([documentText], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url; link.download = `${($("#preview-name").innerText || "resume").trim().replace(/[^\w-]+/g, "-").toLowerCase()}-resume.html`;
    document.body.append(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    $("#preview-status").textContent = "Print-ready resume downloaded as HTML. Open it in a browser and choose Print → Save as PDF.";
  });

  const aiButton = $("#generate-ai"), endpoint = typeof studio.aiEndpoint === "string" ? studio.aiEndpoint.trim() : "";
  if (endpoint) {
    $("#mode-label").textContent = "AI ENDPOINT CONNECTED · REVIEW EVERY DETAIL";
    $("#mode-help").textContent = "AI requests use the endpoint you configured.";
    $(".mode-indicator").classList.add("connected"); aiButton.disabled = false; aiButton.title = "Generate using the configured AI service";
    aiButton.innerHTML = "Generate with AI <span>✦</span>";
    aiButton.addEventListener("click", async () => {
      if (!form.reportValidity()) return;
      aiButton.disabled = true; aiButton.innerHTML = "Working… <span>✦</span>";
      formStatus.textContent = "Sending your resume details to the configured AI endpoint…";
      try {
        const response = await fetch(endpoint, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resumeData: readForm(), instructions: "Improve clarity and professional presentation using only the supplied facts. Do not invent credentials, employers, dates, metrics, skills, or achievements. Return JSON with a resumeData object containing the same fields." })
        });
        if (!response.ok) throw new Error(`The configured service returned ${response.status}.`);
        const result = await response.json();
        if (!result.resumeData || typeof result.resumeData !== "object") throw new Error("The service response must contain a resumeData object.");
        fillForm(result.resumeData); renderPreview(readForm());
        playResumeFlip();
        formStatus.textContent = "AI-assisted resume ready. Check every detail for accuracy before using it.";
      } catch (error) {
        formStatus.textContent = `Could not reach the configured AI endpoint: ${error.message} Check your endpoint and try again.`;
      } finally { aiButton.disabled = false; aiButton.innerHTML = "Generate with AI <span>✦</span>"; }
    });
  }
})();
