/* =========================================
   SCHOOL 017 — GRADIENT BACKGROUND
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================
       01. SELECT ELEMENTS
    ===================================== */

    const elements = {
        // Navigation
        menuToggle: document.querySelector(".menu-toggle"),
        mobileNav: document.querySelector("#mobile-nav"),

        // Preview
        preview: document.querySelector("#gradient-preview"),
        previewType: document.querySelector("#preview-type"),

        // Gradient controls
        typeButtons: document.querySelectorAll(".type-btn"),
        angleControl: document.querySelector("#angle-control"),
        angle: document.querySelector("#gradient-angle"),
        angleValue: document.querySelector("#angle-value"),

        // Colors
        colorOne: document.querySelector("#color-one"),
        colorTwo: document.querySelector("#color-two"),
        colorThree: document.querySelector("#color-three"),

        colorOneValue: document.querySelector("#color-one-value"),
        colorTwoValue: document.querySelector("#color-two-value"),
        colorThreeValue: document.querySelector("#color-three-value"),

        // Presets
        presets: document.querySelectorAll(".preset-btn"),

        // Generated CSS
        code: document.querySelector("#gradient-code"),
        copyButton: document.querySelector("#copy-gradient"),

        // Reset
        resetButton: document.querySelector("#reset-gradient"),
    };

    /* =====================================
       02. CONFIGURATION
    ===================================== */

    const DEFAULT_CONFIG = {
        type: "linear",
        angle: 135,

        colors: ["#7558FF", "#FF718B", "#FFBD75"],
    };

    const PRESETS = {
        sunset: {
            type: "linear",
            angle: 135,
            colors: ["#FF512F", "#DD2476", "#FFBD75"],
        },

        ocean: {
            type: "linear",
            angle: 135,
            colors: ["#2193B0", "#48B1BF", "#6DD5ED"],
        },

        candy: {
            type: "radial",
            angle: 135,
            colors: ["#C471F5", "#FA71CD", "#7558FF"],
        },

        aurora: {
            type: "linear",
            angle: 135,
            colors: ["#00C9A7", "#845EC2", "#4B8BFF"],
        },
    };

    /* =====================================
       03. APPLICATION STATE
    ===================================== */

    const state = {
        type: DEFAULT_CONFIG.type,
        angle: DEFAULT_CONFIG.angle,
        colors: [...DEFAULT_CONFIG.colors],
        activePreset: null,
    };

    /* =====================================
       04. DOM HELPERS
    ===================================== */

    function updateText(element, value) {
        if (!element) return;

        element.textContent = value;
    }

    function getGradient() {
        const [colorOne, colorTwo, colorThree] = state.colors;

        if (state.type === "radial") {
            return `radial-gradient(circle, ${colorOne} 0%, ${colorTwo} 50%, ${colorThree} 100%)`;
        }

        return `linear-gradient(${state.angle}deg, ${colorOne} 0%, ${colorTwo} 50%, ${colorThree} 100%)`;
    }

    /* =====================================
       05. UPDATE GRADIENT PREVIEW
    ===================================== */

    function updatePreview() {
        if (!elements.preview) return;

        const gradient = getGradient();

        elements.preview.style.background = gradient;

        // Update gradient type label
        updateText(elements.previewType, state.type.toUpperCase());

        // Update generated CSS
        updateText(elements.code, `background: ${gradient};`);
    }

    /* =====================================
       06. UPDATE COLOR LABELS
    ===================================== */

    function updateColorLabels() {
        const colorElements = [
            elements.colorOneValue,
            elements.colorTwoValue,
            elements.colorThreeValue,
        ];

        state.colors.forEach((color, index) => {
            updateText(colorElements[index], color.toUpperCase());
        });
    }

    /* =====================================
       07. UPDATE ANGLE
    ===================================== */

    function updateAngle() {
        updateText(elements.angleValue, `${state.angle}°`);

        if (elements.angle) {
            elements.angle.value = state.angle;
        }
    }

    /* =====================================
       08. UPDATE GRADIENT TYPE
    ===================================== */

    function updateTypeButtons() {
        elements.typeButtons.forEach((button) => {
            const isActive = button.dataset.type === state.type;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", String(isActive));
        });

        // Angle is only relevant to linear gradients
        if (elements.angleControl) {
            elements.angleControl.hidden = state.type !== "linear";
        }
    }

    /* =====================================
       09. UPDATE PRESET SELECTION
    ===================================== */

    function updatePresetButtons() {
        elements.presets.forEach((button) => {
            const isActive = button.dataset.preset === state.activePreset;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", String(isActive));
        });
    }

    /* =====================================
       10. RENDER APPLICATION
    ===================================== */

    function render() {
        // Update inputs
        if (elements.colorOne) {
            elements.colorOne.value = state.colors[0];
        }

        if (elements.colorTwo) {
            elements.colorTwo.value = state.colors[1];
        }

        if (elements.colorThree) {
            elements.colorThree.value = state.colors[2];
        }

        // Update interface
        updateColorLabels();
        updateAngle();
        updateTypeButtons();
        updatePresetButtons();

        // Update visual preview
        updatePreview();
    }

    /* =====================================
       11. CHANGE GRADIENT TYPE
    ===================================== */

    elements.typeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedType = button.dataset.type;

            if (!["linear", "radial"].includes(selectedType)) {
                return;
            }

            state.type = selectedType;
            state.activePreset = null;

            render();
        });
    });

    /* =====================================
       12. CHANGE GRADIENT ANGLE
    ===================================== */

    if (elements.angle) {
        elements.angle.addEventListener("input", () => {
            state.angle = Number(elements.angle.value);

            state.activePreset = null;

            updateAngle();
            updatePresetButtons();
            updatePreview();
        });
    }

    /* =====================================
       13. CHANGE COLORS
    ===================================== */

    const colorInputs = [
        elements.colorOne,
        elements.colorTwo,
        elements.colorThree,
    ];

    colorInputs.forEach((input, index) => {
        if (!input) return;

        input.addEventListener("input", () => {
            state.colors[index] = input.value.toUpperCase();

            state.activePreset = null;

            updateColorLabels();
            updatePresetButtons();
            updatePreview();
        });
    });

    /* =====================================
       14. APPLY PRESETS
    ===================================== */

    elements.presets.forEach((button) => {
        button.addEventListener("click", () => {
            const presetName = button.dataset.preset;
            const preset = PRESETS[presetName];

            if (!preset) return;

            state.type = preset.type;
            state.angle = preset.angle;

            state.colors = [...preset.colors];

            state.activePreset = presetName;

            render();
        });
    });

    /* =====================================
       15. RESET GRADIENT
    ===================================== */

    if (elements.resetButton) {
        elements.resetButton.addEventListener("click", () => {
            state.type = DEFAULT_CONFIG.type;
            state.angle = DEFAULT_CONFIG.angle;

            state.colors = [...DEFAULT_CONFIG.colors];

            state.activePreset = null;

            render();
        });
    }

    /* =====================================
       16. COPY CSS
    ===================================== */

    async function copyText(text) {
        // Modern clipboard API
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        // Fallback for unsupported contexts
        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.pointerEvents = "none";

        document.body.appendChild(textarea);

        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);

        const successful = document.execCommand("copy");

        textarea.remove();

        if (!successful) {
            throw new Error("Clipboard copy failed.");
        }
    }

    if (elements.copyButton) {
        elements.copyButton.addEventListener("click", async () => {
            const button = elements.copyButton;
            const originalText = "Copy CSS";

            const css = `background: ${getGradient()};`;

            try {
                await copyText(css);

                button.textContent = "Copied ✓";
                button.classList.add("copied");

                if (button.copyTimeout) {
                    clearTimeout(button.copyTimeout);
                }

                button.copyTimeout = setTimeout(() => {
                    button.textContent = originalText;
                    button.classList.remove("copied");
                }, 1800);
            } catch (error) {
                console.error("Unable to copy CSS:", error);

                button.textContent = "Copy failed";

                setTimeout(() => {
                    button.textContent = originalText;
                }, 1800);
            }
        });
    }

    /* =====================================
       17. MOBILE NAVIGATION
    ===================================== */

    function closeMobileMenu() {
        if (!elements.menuToggle || !elements.mobileNav) {
            return;
        }

        elements.menuToggle.setAttribute("aria-expanded", "false");

        elements.menuToggle.setAttribute("aria-label", "Open navigation");

        elements.mobileNav.hidden = true;
    }

    function openMobileMenu() {
        if (!elements.menuToggle || !elements.mobileNav) {
            return;
        }

        elements.menuToggle.setAttribute("aria-expanded", "true");

        elements.menuToggle.setAttribute("aria-label", "Close navigation");

        elements.mobileNav.hidden = false;
    }

    if (elements.menuToggle && elements.mobileNav) {
        elements.menuToggle.addEventListener("click", () => {
            const isExpanded =
                elements.menuToggle.getAttribute("aria-expanded") === "true";

            if (isExpanded) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Close after selecting a navigation link
        elements.mobileNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        // Close using Escape
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });
    }

    /* =====================================
       18. INITIALIZE APPLICATION
    ===================================== */

    function init() {
        render();
    }

    init();
});
