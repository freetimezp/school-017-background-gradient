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

/* =========================================
   SCHOOL 017 — INTERACTIVE EXPERIMENTS
   Part 05
========================================= */

(() => {
    function initExperiments() {
        const experiments = document.querySelectorAll("[data-experiment]");

        if (!experiments.length) return;

        const colors = {
            violet: "#7558ff",
            pink: "#ff718b",
            orange: "#ffbd75",
        };

        const practicalGradients = {
            sunset: "linear-gradient(135deg, #ff512f, #dd2476)",
            ocean: "linear-gradient(135deg, #2193b0, #48b1bf, #6dd5ed)",
            candy: "linear-gradient(135deg, #c471f5, #fa71cd, #7558ff)",
        };

        experiments.forEach((experiment) => {
            const type = experiment.dataset.experiment;

            const preview = experiment.querySelector("[data-preview]");
            const code = experiment.querySelector("[data-code]");

            if (!preview || !code) return;

            const getControl = (name) => {
                return experiment.querySelector(`[data-control="${name}"]`);
            };

            const getValue = (name) => {
                return getControl(name)?.value;
            };

            const setOutput = (name, value) => {
                const output = experiment.querySelector(
                    `[data-output="${name}"]`,
                );

                if (output) output.textContent = value;
            };

            const updateCode = (value) => {
                code.textContent = `background: ${value};`;
            };

            /* =================================
               01. LINEAR GRADIENT
            ================================= */

            if (type === "linear") {
                const angle = getControl("angle");

                function updateLinear() {
                    const value = Number(angle.value);

                    const gradient =
                        `linear-gradient(${value}deg, ` +
                        `${colors.violet}, ` +
                        `${colors.pink}, ` +
                        `${colors.orange})`;

                    preview.style.background = gradient;

                    setOutput("angle", `${value}°`);
                    updateCode(gradient);
                }

                angle.addEventListener("input", updateLinear);

                updateLinear();
            }

            /* =================================
               02. COLOR STOPS
            ================================= */

            if (type === "stops") {
                const position = getControl("position");

                function updateStops() {
                    const value = Number(position.value);

                    const gradient =
                        `linear-gradient(90deg, ` +
                        `${colors.violet} 0%, ` +
                        `${colors.pink} ${value}%, ` +
                        `${colors.orange} 100%)`;

                    preview.style.background = gradient;

                    setOutput("position", `${value}%`);
                    updateCode(gradient);
                }

                position.addEventListener("input", updateStops);

                updateStops();
            }

            /* =================================
               03. RADIAL GRADIENT
            ================================= */

            if (type === "radial") {
                const shape = getControl("shape");
                const position = getControl("position");

                function updateRadial() {
                    const currentShape = shape.value;
                    const currentPosition = position.value;

                    const gradient =
                        `radial-gradient(${currentShape} at ` +
                        `${currentPosition}, ` +
                        `${colors.violet}, ` +
                        `${colors.pink}, ` +
                        `${colors.orange})`;

                    preview.style.background = gradient;

                    setOutput(
                        "shape",
                        currentShape.charAt(0).toUpperCase() +
                            currentShape.slice(1),
                    );

                    updateCode(gradient);
                }

                shape.addEventListener("change", updateRadial);
                position.addEventListener("change", updateRadial);

                updateRadial();
            }

            /* =================================
               04. MULTIPLE GRADIENTS
            ================================= */

            if (type === "layers") {
                const violet = getControl("violet");
                const pink = getControl("pink");
                const base = getControl("base");

                function updateLayers() {
                    const layers = [];

                    if (violet.checked) {
                        layers.push(
                            "radial-gradient(circle at 20% 20%, " +
                                "rgba(117, 88, 255, 0.95), transparent 45%)",
                        );
                    }

                    if (pink.checked) {
                        layers.push(
                            "radial-gradient(circle at 80% 75%, " +
                                "rgba(255, 113, 139, 0.9), transparent 45%)",
                        );
                    }

                    if (base.checked) {
                        layers.push(
                            "linear-gradient(135deg, #211b38, #5638e8)",
                        );
                    } else {
                        layers.push("#211b38");
                    }

                    const gradient = layers.join(", ");

                    preview.style.background = gradient;
                    updateCode(gradient);
                }

                [violet, pink, base].forEach((control) => {
                    control.addEventListener("change", updateLayers);
                });

                updateLayers();
            }

            /* =================================
               05. REPEATING GRADIENT
            ================================= */

            if (type === "repeating") {
                const size = getControl("size");
                const angle = getControl("angle");

                function updateRepeating() {
                    const stripeSize = Number(size.value);
                    const currentAngle = Number(angle.value);
                    const halfSize = stripeSize / 2;

                    const gradient =
                        `repeating-linear-gradient(` +
                        `${currentAngle}deg, ` +
                        `${colors.violet} 0 ${halfSize}px, ` +
                        `${colors.pink} ${halfSize}px ${stripeSize}px)`;

                    preview.style.background = gradient;

                    setOutput("size", `${stripeSize}px`);
                    updateCode(gradient);
                }

                size.addEventListener("input", updateRepeating);
                angle.addEventListener("input", updateRepeating);

                updateRepeating();
            }

            /* =================================
               06. PRACTICAL GRADIENTS
            ================================= */

            if (type === "practical") {
                const style = getControl("style");
                const contrast = getControl("contrast");

                function updatePractical() {
                    const gradient = practicalGradients[style.value];

                    const isLight = contrast.value === "light";

                    preview.style.background = gradient;
                    preview.style.color = isLight ? "#ffffff" : "#211b38";

                    const button = preview.querySelector("button");

                    if (button) {
                        button.style.color = isLight ? "#211b38" : "#ffffff";

                        button.style.background = isLight
                            ? "#ffffff"
                            : "#211b38";
                    }

                    setOutput("contrast", isLight ? "Light text" : "Dark text");

                    updateCode(
                        `${gradient}; color: ${
                            isLight ? "#ffffff" : "#211b38"
                        };`,
                    );
                }

                style.addEventListener("change", updatePractical);
                contrast.addEventListener("change", updatePractical);

                updatePractical();
            }
        });

        console.log("SCHOOL 017 — INTERACTIVE EXPERIMENTS READY");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initExperiments, {
            once: true,
        });
    } else {
        initExperiments();
    }
})();
