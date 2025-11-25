function allKill() {
  const ls = document.querySelectorAll("a[href]");

  ls.forEach((l) => {
    if (l.dataset.linkDisabled === "true") return;

    const href = l.href;

    if (
      href &&
      !href.includes("mail.google.com") &&
      !href.startsWith("mailto:") &&
      !href.startsWith("javascript:")
    ) {
      const s = document.createElement("span");
      s.innerHTML = l.innerHTML;

      s.style.textDecoration = "line-through";
      s.style.color = "#555";
      s.style.cursor = "not-allowed";
      s.title = `無効化されたリンク: ${href}`;

      l.replaceWith(s);
    } else {
      l.dataset.linkDisabled = "true";
    }
  });
}

const observer = new MutationObserver(() => {
  allKill();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
