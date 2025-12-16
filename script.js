function showPage(pageId) {
  const sections = document.querySelectorAll("main section");
  const buttons = document.querySelectorAll("nav button");

  sections.forEach((section) => {
    section.classList.remove("active");
  });

  buttons.forEach((btn) => {
    btn.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  const activeButton = Array.from(buttons).find((btn) =>
    btn.textContent.toLowerCase().includes(pageId)
  );

  if (activeButton) {
    activeButton.classList.add("active");
  }
}
