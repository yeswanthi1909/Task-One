customElements.define("role-card", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<h3>${this.getAttribute("title-text")}</h3><p>${this.getAttribute("info")}</p><a class="btn" href="#apply">Apply for this role</a>`;
    this.querySelector("a").onclick = () => { document.querySelector("#role").value = this.getAttribute("title-text"); };
  }
});
customElements.define("role-list", class extends HTMLElement {
  connectedCallback() {
    const types = ["All", ...new Set(ROLES.map(r => r.type))];
    this.innerHTML = `<div class="filters">${types.map(t => `<button>${t}</button>`).join("")}</div><div class="grid"></div>`;
    const buttons = [...this.querySelectorAll(".filters button")];
    const show = type => {
      buttons.forEach(b => b.setAttribute("aria-pressed", b.textContent === type));
      this.querySelector(".grid").innerHTML = ROLES.filter(r => type === "All" || r.type === type)
        .map(r => `<role-card title-text="${r.title}" info="${r.info}"></role-card>`).join("");
    };
    buttons.forEach(b => b.onclick = () => show(b.textContent));
    show("All");
  }
});
