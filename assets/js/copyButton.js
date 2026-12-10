document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".post-content pre").forEach((pre) => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "Copiar";

    btn.addEventListener("click", () => {
      const code = pre.querySelector("code");
      if (!code) return;
      navigator.clipboard.writeText(code.innerText).then(() => {
        btn.textContent = "¡Copiado!";
        setTimeout(() => {
          btn.textContent = "Copiar";
        }, 1600);
      });
    });

    pre.appendChild(btn);
  });
});
