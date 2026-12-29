customElements.define("apply-form", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<form>
      <label>Full name<input name="name" required minlength="3"></label>
      <label>Email<input name="email" type="email" required></label>
      <label>Role<select id="role" name="role" required><option value="">Choose a role</option>${ROLES.map(r => `<option>${r.title}</option>`).join("")}</select></label>
      <button class="btn">Send application</button><p class="msg" role="status"></p></form>`;
    const form = this.querySelector("form");
    form.onsubmit = e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      let saved = true;
      try {
        const all = JSON.parse(localStorage.getItem("applications") || "[]");
        localStorage.setItem("applications", JSON.stringify([...all, data]));
      } catch { saved = false; }
      this.querySelector(".msg").textContent = saved
        ? `Application saved in this browser for ${data.role}. This demo does not send it anywhere.`
        : "Your browser blocked saving. Allow site storage and try again.";
      form.reset();
    };
  }
});
