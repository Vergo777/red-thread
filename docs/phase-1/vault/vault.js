const controls = [...document.querySelectorAll(".photo-toggle")];
const exhibits = [...document.querySelectorAll("[data-photo]")];

if (exhibits.length) {
  controls.forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      button.disabled = true;
      const status = document.querySelector(".photo-status");
      status.textContent = "Loading photos from Wikimedia…";
      const results = await Promise.all(
        exhibits.map(
          (exhibit) =>
            new Promise((resolve) => {
              const image = new Image();
              const timer = setTimeout(() => resolve(false), 5500);
              image.alt = exhibit.dataset.alt;
              image.referrerPolicy = "no-referrer";
              image.onload = () => {
                clearTimeout(timer);
                exhibit.querySelector(".visual").replaceChildren(image);
                exhibit.querySelector(".art-label").hidden = true;
                exhibit.classList.add("has-photo");
                resolve(true);
              };
              image.onerror = () => {
                clearTimeout(timer);
                resolve(false);
              };
              image.src = exhibit.dataset.photo;
            }),
        ),
      );
      const loaded = results.filter(Boolean).length;
      status.textContent =
        loaded === exhibits.length
          ? "Licensed photos loaded."
          : "Some photos could not load. The captions link to the originals.";
      button.hidden = loaded === exhibits.length;
      button.disabled = false;
    });
  });
}
