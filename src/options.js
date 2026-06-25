import { bindEnabledControl } from "./settings.js";

const toggle = document.querySelector("#enabled-toggle");
const pill = document.querySelector("#status-pill");

await bindEnabledControl(toggle, pill);
