/*
 * Recommendations: the full text opens in a native <dialog>, so the card keeps
 * the same height as the others. The buttons stay hidden without JavaScript.
 */
(function () {
  const dialog = document.getElementById("recommendation-dialog");
  if (!dialog) return;

  const title = dialog.querySelector(".recommendation-dialog__title");
  const meta = dialog.querySelector(".recommendation-dialog__meta");
  const text = dialog.querySelector(".recommendation-dialog__text");
  const link = dialog.querySelector(".recommendation-dialog__link");

  document.querySelectorAll("[data-recommendation-open]").forEach((button) => {
    const template = document.getElementById(button.dataset.recommendationOpen);
    const card = button.closest(".recommendation-card");
    if (!template || !card) return;

    button.hidden = false;
    button.setAttribute("aria-haspopup", "dialog");

    button.addEventListener("click", () => {
      title.textContent = card.querySelector(".projects__title").textContent;
      meta.textContent = card.querySelector(".projects__subtitle").textContent;
      text.replaceChildren(template.content.cloneNode(true));

      if (button.dataset.linkedin) {
        link.href = button.dataset.linkedin;
        link.hidden = false;
      } else {
        link.hidden = true;
      }

      dialog.showModal();
    });
  });

  dialog.querySelector("[data-dialog-close]").addEventListener("click", () => dialog.close());

  // Clicking the dimmed backdrop closes the dialog
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
