const boxes = document.querySelectorAll<HTMLElement>("[data-going]");

const show = (box: HTMLElement, count: number) => {
  const past = !!box.dataset.past;
  box.querySelector("span")!.textContent =
    past && !count ? "" : `${count} ${past ? "varė" : "cj varo"}`;
};

boxes.forEach(box => {
  const btn = box.querySelector("button");
  if (!btn) return;
  const slug = box.dataset.going!;
  const flag = `going:${slug}`;

  const render = () => {
    const going = !!localStorage.getItem(flag);
    btn.textContent = going ? "Cj varau ✓" : "Cj varau";
    btn.setAttribute("aria-pressed", String(going));
  };
  render();

  btn.addEventListener("click", async () => {
    btn.disabled = true;
    const going = !!localStorage.getItem(flag);
    let id = localStorage.getItem("visitorId");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("visitorId", id);
    }
    try {
      const res = await fetch(`/api/going/${slug}`, {
        method: going ? "DELETE" : "POST",
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error();
      show(box, (await res.json()).count);
      if (going) localStorage.removeItem(flag);
      else localStorage.setItem(flag, "1");
      render();
    } catch {
      // request failed, so leave the button as it was
    } finally {
      btn.disabled = false;
    }
  });
});

if (boxes.length) {
  fetch("/api/going")
    .then(res => (res.ok ? res.json() : Promise.reject()))
    .then(counts => boxes.forEach(box => show(box, counts[box.dataset.going!] ?? 0)))
    .catch(() => {});
}