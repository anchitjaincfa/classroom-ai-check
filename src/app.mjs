import { products, criteria } from "./data.mjs";
import { verdictFor, verdictText } from "./rating.mjs";

const search = document.querySelector("#search");
const cards = document.querySelector("#cards");
const empty = document.querySelector("#empty-state");
const detailDialog = document.querySelector("#detail-dialog");
const methodologyDialog = document.querySelector("#methodology-dialog");
let filter = "all";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function statusFor(product) { return verdictFor(product.assessment); }
function statusMarkup(status) { return '<span class="status ' + status + '">' + verdictText[status] + '</span>'; }
function colorFor(name) {
  const palettes = [["#e3eee9","#4a7868"],["#edf0fa","#6878ab"],["#f8eee4","#ae7958"],["#e8edf2","#5f7893"],["#f2edfa","#8d6aa7"]];
  return palettes[[...name].reduce((total, char) => total + char.charCodeAt(0), 0) % palettes.length];
}
function render() {
  const query = search.value.trim().toLowerCase();
  const reviewed = products.filter((product) => statusFor(product) !== "needs-review").length;
  document.querySelector("#tracked-count").textContent = products.length;
  document.querySelector("#all-count").textContent = products.length;
  document.querySelector("#reviewed-count").textContent = reviewed;
  document.querySelector("#needs-count").textContent = products.length - reviewed;
  const visible = products.filter((product) => {
    const matches = [product.name, product.vendor, product.category, product.tier, product.audience].join(" ").toLowerCase().includes(query);
    const status = statusFor(product);
    return matches && (filter === "all" || (filter === "reviewed" ? status !== "needs-review" : status === "needs-review"));
  });
  document.querySelector("#results-count").textContent = visible.length + " " + (visible.length === 1 ? "result" : "results");
  empty.hidden = visible.length > 0;
  empty.querySelector("p").textContent = filter === "all" ? "Try another name, or prepare a request for your district team." : "No result is visible with this filter. Choose All uses to search the whole directory.";
  cards.innerHTML = visible.map((product) => {
    const status = statusFor(product);
    const [background, foreground] = colorFor(product.name);
    return '<button class="app-card" type="button" data-id="' + escapeHtml(product.id) + '" aria-label="View ' + escapeHtml(product.name + " for " + product.audience + ", " + product.tier + " tier, " + verdictText[status]) + '">' +
      '<span class="card-top"><span class="logo" style="--logo-bg:' + background + ';--logo-color:' + foreground + '">' + escapeHtml(product.name.slice(0,1)) + '</span><span class="card-arrow" aria-hidden="true">↗</span></span>' +
      '<h3>' + escapeHtml(product.name) + '</h3><p class="vendor">' + escapeHtml(product.vendor) + ' · ' + escapeHtml(product.category) + '</p>' +
      '<p class="scope"><b>' + escapeHtml(product.audience) + '</b> · ' + escapeHtml(product.tier) + '<br>' + escapeHtml(product.use) + '</p>' +
      '<span class="card-bottom">' + statusMarkup(status) + '<span class="card-date">' + (product.assessment ? 'Checked ' + escapeHtml(product.assessment.reviewedAt) : 'No published finding') + '</span></span></button>';
  }).join("");
}
function detail(product) {
  const status = statusFor(product);
  const findings = product.assessment?.findings ?? [];
  const evidence = findings.map((finding) => '<div class="evidence"><strong>' + escapeHtml(finding.label) + '</strong><p>' + escapeHtml(finding.explanation) + '</p><blockquote>“' + escapeHtml(finding.evidence.excerpt) + '”</blockquote><a href="' + escapeHtml(finding.evidence.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(finding.evidence.source) + ' ↗</a></div>').join("");
  document.querySelector("#detail-content").innerHTML =
    '<div class="modal-kicker">APP SCREENING · ' + escapeHtml(product.category.toUpperCase()) + '</div>' +
    '<h2 id="detail-title">' + escapeHtml(product.name) + '</h2><p>' + escapeHtml(product.description) + '</p>' +
    '<div class="detail-meta"><span class="meta-chip">' + escapeHtml(product.tier) + ' tier</span><span class="meta-chip">' + escapeHtml(product.audience) + '</span><span class="meta-chip">' + escapeHtml(product.use) + '</span></div>' +
    '<div class="detail-verdict">' + statusMarkup(status) + '<p>' + (status === "needs-review" ? 'We do not have enough current evidence for this exact use. Ask your district before adoption.' : status === "skip-stale" ? 'A prior age restriction was found. Evidence is due for recheck; verify current vendor terms before use.' : 'This age finding applies only to the account type, age group, and use shown above. Other privacy criteria have not been assessed.') + '</p></div>' +
    (findings.length && status !== "needs-review" ? '<h3>What the vendor says</h3>' + evidence + '<p>Checked ' + escapeHtml(product.assessment.reviewedAt) + ' · Reviewer: ' + escapeHtml(product.assessment.reviewer) + '</p>' : '') +
    '<div class="detail-note">Public screening is not district approval, legal advice, or a security audit. Check your local policy and agreements before classroom use.</div>';
  detailDialog.showModal();
  history.replaceState(null, "", "#app=" + encodeURIComponent(product.id));
}
document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
  filter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach((item) => { item.classList.toggle("active", item === button); item.setAttribute("aria-pressed", String(item === button)); });
  render();
}));
search.addEventListener("input", render);
document.querySelector("#clear-button").addEventListener("click", () => { search.value = ""; filter = "all"; document.querySelectorAll(".filter").forEach((item) => { item.classList.toggle("active", item.dataset.filter === "all"); item.setAttribute("aria-pressed", String(item.dataset.filter === "all")); }); search.focus(); render(); });

cards.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (button) detail(products.find((product) => product.id === button.dataset.id));
});
document.querySelector("#open-methodology").addEventListener("click", () => methodologyDialog.showModal());
document.querySelectorAll(".modal-close").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
detailDialog.addEventListener("close", () => { if (location.hash.startsWith("#app=")) history.replaceState(null, "", "#directory"); });
document.querySelector("#request-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const app = document.querySelector("#request-name").value.trim();
  const website = document.querySelector("#request-url").value.trim();
  if (!app) return;
  const subject = encodeURIComponent("Classroom AI app review request: " + app);
  const body = encodeURIComponent("App: " + app + "\nWebsite: " + (website || "Not supplied") + "\n\nPlease send this request to your district technology or privacy team. Do not add student information.");
  location.href = "mailto:?subject=" + subject + "&body=" + body;
});
render();
if (location.hash.startsWith("#app=")) {
  try { const product = products.find((item) => item.id === decodeURIComponent(location.hash.slice(5))); if (product) detail(product); } catch { /* Ignore malformed links. */ }
}



