customElements.define("status-tracker", class extends HTMLElement {
  connectedCallback() {
    const stages = [["Applied","Your details have reached the team."],["Shortlisted","The team wants to know more about you."],["Interview","Pick a time and prepare your projects."],["Selected","You got the role. Check your email."]];
    this.innerHTML = `<div class="tracker"><h3>Sample application status</h3>
      ${stages.map(s => `<button aria-pressed="false">${s[0]}</button>`).join("")}<p aria-live="polite"></p></div>`;
    const buttons = [...this.querySelectorAll("button")];
    const show = i => {
      buttons.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
      this.querySelector("p").textContent = stages[i][1];
    };
    buttons.forEach((b, i) => b.onclick = () => show(i));
    show(1);
  }
});
