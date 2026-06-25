export const SETTINGS_KEY = "korochin-adfilter:enabled";

export async function getEnabled() {
  const result = await chrome.storage.sync.get({ [SETTINGS_KEY]: true });
  return Boolean(result[SETTINGS_KEY]);
}

export async function setEnabled(enabled) {
  await chrome.storage.sync.set({ [SETTINGS_KEY]: Boolean(enabled) });
}

export function renderState(toggle, pill, enabled) {
  toggle.checked = enabled;
  pill.textContent = enabled ? "ON" : "OFF";
  pill.dataset.enabled = String(enabled);
}

export async function bindEnabledControl(toggle, pill) {
  renderState(toggle, pill, await getEnabled());

  toggle.addEventListener("change", async () => {
    await setEnabled(toggle.checked);
    renderState(toggle, pill, toggle.checked);
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "sync" || !changes[SETTINGS_KEY]) {
      return;
    }

    renderState(toggle, pill, Boolean(changes[SETTINGS_KEY].newValue));
  });
}
