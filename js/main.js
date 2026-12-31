import { themeToggle } from "./theme-toggle.js";
import { caseStudy } from "./case-study.js";
import { copyEmail } from "./copyToClipboard.js";

document.addEventListener('DOMContentLoaded', () => {
    themeToggle();
    caseStudy();
    copyEmail();
});