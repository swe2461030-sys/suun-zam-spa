import { t } from "../i18n/i18n.js";

export function mountFooter(root) {
  if (!root) return;
  root.innerHTML = `
    <footer class="footer">
      <div class="container">
        <strong>🥛 ${t("nav.brand")}</strong>
        <span class="muted">© 2026 · ${t("footer.rights")} · ${t("footer.demo")}</span>
      </div>
    </footer>`;
}
