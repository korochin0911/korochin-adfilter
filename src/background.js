const SETTINGS_KEY = "korochin-adfilter:enabled";

async function setBadge(enabled) {
  await chrome.action.setBadgeText({ text: enabled ? "ON" : "OFF" });
  await chrome.action.setBadgeBackgroundColor({
    color: enabled ? "#177245" : "#8a2f2f"
  });
}

async function setRulesetEnabled(enabled) {
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: enabled ? ["default_rules"] : [],
    disableRulesetIds: enabled ? [] : ["default_rules"]
  });
  await setBadge(enabled);
}

async function getEnabled() {
  const result = await chrome.storage.sync.get({ [SETTINGS_KEY]: true });
  return Boolean(result[SETTINGS_KEY]);
}

chrome.runtime.onInstalled.addListener(async () => {
  const enabled = await getEnabled();
  await setRulesetEnabled(enabled);
});

chrome.runtime.onStartup.addListener(async () => {
  const enabled = await getEnabled();
  await setRulesetEnabled(enabled);
});

chrome.storage.onChanged.addListener(async (changes, areaName) => {
  if (areaName !== "sync" || !changes[SETTINGS_KEY]) {
    return;
  }

  await setRulesetEnabled(Boolean(changes[SETTINGS_KEY].newValue));
});

