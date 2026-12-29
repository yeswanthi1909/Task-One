customElements.define("site-header", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<nav class="wrap nav" style="padding:.8rem 0">
      <a class="logo" href="#">InternTrack</a>
      <button class="menu" aria-expanded="false">Menu</button>
      <div class="links"><a href="#roles">Roles</a><a href="#how">How it works</a><a href="#apply">Apply</a></div></nav>`;
    const btn = this.querySelector(".menu"), links = this.querySelector(".links");
    const set = open => { links.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
    btn.onclick = () => set(!links.classList.contains("open"));
    links.onclick = () => set(false);
  }
});
customElements.define("site-footer", class extends HTMLElement {
  connectedCallback() { this.textContent = "© " + new Date().getFullYear() + " InternTrack. A student project."; }
});
