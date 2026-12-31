"use client";

// Dark is the default. Choosing light sets data-theme="light" on <html> and is
// remembered; app/layout.js puts it back before the page is drawn.
function toggle() {
  const { dataset } = document.documentElement;
  const light = dataset.theme !== "light";
  if (light) dataset.theme = "light";
  else delete dataset.theme;
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {
    // Storage is blocked: the switch still works, it just is not remembered.
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between dark and light"
      className="grid size-11 cursor-pointer place-items-center"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
        <path
          fillRule="evenodd"
          d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm0 2.6v15.8a7.9 7.9 0 0 1 0-15.8Z"
        />
      </svg>
    </button>
  );
}
