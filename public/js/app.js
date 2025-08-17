import { devices } from "./devices.js";

document.addEventListener("DOMContentLoaded", () => {
  // --- Constants & Elements ---
  const VIEWPORT_MARGIN = 0.95;
  const DESKTOP_MIN_WIDTH = 1024; // Minimum width to trigger desktop version
  const shutterSound = new Audio(
    "https://www.soundjay.com/mechanical/camera-shutter-click-01.mp3"
  );
  const previewArea = document.querySelector(".preview-area");
  const previewContainer = document.getElementById("preview-container");
  const iframe = document.getElementById("preview-frame");
  const deviceOutline = document.getElementById("device-outline");
  const flashOverlay = document.getElementById("screenshot-flash");
  const captureBtn = document.getElementById("capture-btn");
  const portraitBtn = document.getElementById("portrait-btn");
  const landscapeBtn = document.getElementById("landscape-btn");
  const tabContainer = document.querySelector(".sidebar-tabs");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const deviceListContainer = document.querySelector(".device-list");
  const customWidthInput = document.getElementById("custom-width");
  const customHeightInput = document.getElementById("custom-height");
  const setCustomSizeBtn = document.getElementById("set-custom-size-btn");

  let currentDevice = devices[0];
  let isLandscape = false;
  const targetUrl = new URL(document.querySelector(".target-info a").href);

  // --- Core Logic: Load, Inject, and Scale ---
  async function loadAndScaleIframe() {
    if (!currentDevice) return;

    // Determine correct orientation data
    if (!currentDevice.portrait && currentDevice.landscape) {
      isLandscape = true;
    }
    setOrientationUI();
    let orientationData = isLandscape
      ? currentDevice.landscape
      : currentDevice.portrait;
    if (!orientationData) return;

    // Special handling for TV devices with no outline in landscape
    const isTV =
      currentDevice.category === "TV" &&
      isLandscape &&
      (!orientationData.outline || orientationData.outline === "");

    // Set visual mockup container size and scale it to fit the viewport
    const availableWidth = previewArea.clientWidth;
    const availableHeight = previewArea.clientHeight;
    const scale = Math.min(
      (availableWidth * VIEWPORT_MARGIN) / orientationData.outlineWidth,
      (availableHeight * VIEWPORT_MARGIN) / orientationData.outlineHeight,
      1
    );
    previewContainer.style.width = `${orientationData.outlineWidth}px`;
    previewContainer.style.height = `${orientationData.outlineHeight}px`;
    previewContainer.style.transform = `scale(${scale})`;

    // TV: Use custom CSS for TV frame if no outline
    if (isTV) {
      deviceOutline.src = "";
      deviceOutline.style.display = "none";
      deviceOutline.style.width = "100%";
      deviceOutline.style.height = "100%";
      iframe.style.border = "2px solid #000";
      iframe.style.borderRadius = "16px";

      previewContainer.style.position = "relative";
    } else {
      deviceOutline.src = orientationData.outline;
      deviceOutline.style.display = "";
      previewContainer.style.background = "";
      previewContainer.style.border = "";
      previewContainer.style.borderRadius = "";
      previewContainer.style.boxShadow = "";
      previewContainer.style.position = "";
    }

    // Determine if this should show desktop version
    const isDesktopDevice =
      currentDevice.category === "Laptop" ||
      currentDevice.category === "TV" ||
      orientationData.screenWidth >= DESKTOP_MIN_WIDTH;

    // Set IFRAME element to exact screen dimensions for positioning
    iframe.style.width = `${orientationData.screenWidth}px`;
    iframe.style.height = `${orientationData.screenHeight}px`;
    iframe.style.left = `${orientationData.screenX}px`;
    iframe.style.top = `${orientationData.screenY}px`;
    iframe.style.transform = "none";
    iframe.style.overflow = "hidden";

    // For TV: center the iframe inside the TV frame
    if (isTV) {
      iframe.style.position = "absolute";
      iframe.style.top = "50%";
      iframe.style.left = "50%";
      iframe.style.transform = "translate(-50%, -50%)";
    } else {
      iframe.style.position = "";
      iframe.style.borderRadius = "";
      iframe.style.boxShadow = "";
      iframe.style.background = "";
    }

    // Fetch and inject content via the server proxy
    try {
      iframe.style.visibility = "hidden"; // Hide while loading

      iframe.src = targetUrl.href;

      // Wait for the srcdoc to load, then inject scaling CSS
      iframe.onload = () => {
        try {
          const iframeDoc = iframe.contentDocument;
          const iframeWin = iframe.contentWindow;

          if (isDesktopDevice) {
            // For desktop devices: force desktop layout and scale to fit
            const desktopWidth = Math.max(
              1440,
              orientationData.screenWidth * 1.5
            );
            const scaleToFit = orientationData.screenWidth / desktopWidth;

            // Remove any existing viewport meta tags first
            const existingViewports = iframeDoc.querySelectorAll(
              'meta[name="viewport"]'
            );
            existingViewports.forEach((meta) => meta.remove());

            // Set viewport to desktop width - this is crucial for getting desktop layout
            const viewportMeta = document.createElement("meta");
            viewportMeta.name = "viewport";
            viewportMeta.content = `width=${desktopWidth}, initial-scale=1.0, maximum-scale=1.0, user-scalable=no`;
            iframeDoc.head.appendChild(viewportMeta);

            // Force the window to report desktop dimensions
            try {
              Object.defineProperty(iframeWin, "innerWidth", {
                value: desktopWidth,
                writable: false,
              });
              Object.defineProperty(iframeWin, "outerWidth", {
                value: desktopWidth,
                writable: false,
              });
            } catch (e) {
              // Some browsers might not allow this
            }

            const style = document.createElement("style");
            style.textContent = `
              html {
                width: 100% !important;
                min-width: ${desktopWidth}px !important;
                overflow-x: hidden !important;
              }
              body {
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
                min-width: ${desktopWidth}px !important;
                transform: scale(${scaleToFit}) !important;
                transform-origin: top left !important;
                overflow-x: hidden !important;
              }
              
              /* Force desktop styles by targeting common responsive breakpoints */
              @media (max-width: ${desktopWidth}px) {
                * {
                  /* Override mobile styles */
                }
              }
              
              /* Ensure fixed/sticky elements scale properly */
              *[style*="position: fixed"], *[style*="position: sticky"],
              .fixed, .sticky {
                transform: scale(${scaleToFit}) !important;
                transform-origin: top left !important;
              }
            `;
            iframeDoc.head.appendChild(style);

            // For TV: add extra CSS for overscan and TV look
            if (isTV) {
              const tvStyle = document.createElement("style");

              iframeDoc.head.appendChild(tvStyle);
            }

            // Trigger a resize event to make responsive designs recalculate
            setTimeout(() => {
              try {
                const resizeEvent = new Event("resize");
                iframeWin.dispatchEvent(resizeEvent);
              } catch (e) {
                console.warn("Could not trigger resize event:", e);
              }
            }, 100);
          } else {
            // Mobile scaling: scale the content to fit the iframe
            setTimeout(() => {
              try {
                const bodyWidth =
                  iframeDoc.body.scrollWidth || iframeDoc.body.offsetWidth;
                const scaleFactor =
                  orientationData.screenWidth / Math.max(bodyWidth, 320);

                const style = document.createElement("style");
                style.textContent = `
                  html, body {
                    margin: 0 !important;
                    padding: 0 !important;
                    width: ${orientationData.screenWidth}px !important;
                    height: ${orientationData.screenHeight}px !important;
                    overflow-x: hidden !important;
                    transform: scale(${scaleFactor}) !important;
                    transform-origin: top left !important;
                  }
                  body {
                    width: ${Math.max(bodyWidth, 320)}px !important;
                  }
                `;
                iframeDoc.head.appendChild(style);
              } catch (e) {
                console.warn("Could not apply mobile scaling:", e);
              }
            }, 100);
          }

          iframe.style.visibility = "visible";
        } catch (e) {
          console.warn("Could not inject scaling styles into iframe:", e);
          iframe.style.visibility = "visible";
        }
      };
    } catch (error) {
      console.error("Failed to load iframe content:", error);
      iframe.srcdoc = `<h2>Error</h2><p>${error.message}</p>`;
      iframe.style.visibility = "visible";
    }
  }

  // --- Helper Functions ---
  function populateDeviceList() {
    deviceListContainer.innerHTML = devices
      .map((device) => {
        const iconSrc = device.portrait
          ? device.portrait.outline
          : device.landscape.outline;
        const screenW = device.portrait
          ? device.portrait.actualWidth
          : device.landscape.actualWidth;
        const screenH = device.portrait
          ? device.portrait.actualHeight
          : device.landscape.actualHeight;
        return `
      <div class="device-item" data-name="${device.name}">
        <img src="${
          iconSrc ||
          "https://i.ibb.co/d0ySMDRN/20250817-2059-Uiframe-Logo-Design-simple-compose-01k2w9eb2reqathnttk81wt18h.png"
        }" alt="${
          device.name
        }" style="height: 40px; width: auto; filter: invert(0.8);">
        <div class="device-info">
          <span class="device-name">${device.name}</span>
          <span class="device-dims">${screenW} x ${screenH}</span>
        </div>
      </div>
    `;
      })
      .join("");
  }

  function updateActiveDeviceUI() {
    document
      .querySelectorAll(".device-item")
      .forEach((item) => item.classList.remove("active"));
    if (currentDevice && currentDevice.name !== "Custom") {
      const activeItem = document.querySelector(
        `.device-item[data-name="${currentDevice.name}"]`
      );
      if (activeItem) activeItem.classList.add("active");
    }
  }

  function switchTab(tabName) {
    tabContainer
      .querySelectorAll(".tab-btn")
      .forEach((btn) =>
        btn.classList.toggle("active", btn.dataset.tab === tabName)
      );
    tabPanels.forEach((panel) =>
      panel.classList.toggle("active", panel.id === `${tabName}-panel`)
    );
  }

  function setOrientationUI() {
    if (!currentDevice) return;
    portraitBtn.classList.toggle("active", !isLandscape);
    landscapeBtn.classList.toggle("active", isLandscape);
    portraitBtn.disabled = !currentDevice.portrait;
    landscapeBtn.disabled = !currentDevice.landscape;
  }

  // --- Event Listeners ---
  deviceListContainer.addEventListener("click", (e) => {
    const deviceItem = e.target.closest(".device-item");
    if (deviceItem) {
      currentDevice = devices.find((d) => d.name === deviceItem.dataset.name);
      isLandscape = !currentDevice.portrait && currentDevice.landscape;
      updateActiveDeviceUI();
      loadAndScaleIframe();
    }
  });

  portraitBtn.addEventListener("click", () => {
    if (isLandscape && currentDevice.portrait) {
      isLandscape = false;
      loadAndScaleIframe();
    }
  });

  landscapeBtn.addEventListener("click", () => {
    if (!isLandscape && currentDevice.landscape) {
      isLandscape = true;
      loadAndScaleIframe();
    }
  });

  // --- EVENT LISTENER for Tab Switching ---
  tabContainer.addEventListener("click", (e) => {
    if (e.target.matches(".tab-btn")) {
      switchTab(e.target.dataset.tab);
    }
  });

  setCustomSizeBtn.addEventListener("click", () => {
    const width = parseInt(customWidthInput.value, 10);
    const height = parseInt(customHeightInput.value, 10);

    if (width > 0 && height > 0) {
      // Create a temporary device object for the custom size
      currentDevice = {
        name: "Custom",
        category: width >= DESKTOP_MIN_WIDTH ? "Desktop" : "Mobile", // Auto-detect category
        portrait: {
          outline: "",
          outlineWidth: width,
          outlineHeight: height,
          screenWidth: width,
          screenHeight: height,
          screenX: 0,
          screenY: 0,
        },
        landscape: {
          outline: "",
          outlineWidth: height,
          outlineHeight: width,
          screenWidth: height,
          screenHeight: width,
          screenX: 0,
          screenY: 0,
        },
      };

      updateActiveDeviceUI();
      loadAndScaleIframe();
    } else {
      alert("Please enter a valid width and height.");
    }
  });

  // --- Screenshot Logic ---
  captureBtn.addEventListener("click", () => {
    if (!currentDevice) return;

    const orientationData = isLandscape
      ? currentDevice.landscape
      : currentDevice.portrait;
    if (!orientationData) {
      alert("No valid orientation data for screenshot.");
      return;
    }

    shutterSound.currentTime = 0;
    shutterSound.play();
    flashOverlay.classList.add("flash-active");
    setTimeout(() => flashOverlay.classList.remove("flash-active"), 500);

    const outlineImg = new Image();
    outlineImg.crossOrigin = "anonymous";
    outlineImg.src = orientationData.outline;

    outlineImg.onload = () => {
      html2canvas(iframe.contentDocument.body, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
      })
        .then((websiteCanvas) => {
          const finalCanvas = document.createElement("canvas");
          const finalCtx = finalCanvas.getContext("2d");
          finalCanvas.width = orientationData.outlineWidth;
          finalCanvas.height = orientationData.outlineHeight;
          finalCtx.drawImage(
            websiteCanvas,
            orientationData.screenX,
            orientationData.screenY
          );
          if (orientationData.outline) {
            // Only draw outline if it exists
            finalCtx.drawImage(outlineImg, 0, 0);
          }
          const link = document.createElement("a");
          link.download = `uiframe-capture-${currentDevice.name.replace(
            / /g,
            "-"
          )}.png`;
          link.href = finalCanvas.toDataURL("image/png");
          link.click();
        })
        .catch((err) => {
          console.error("Screenshot failed:", err);
          alert("Screenshot failed. This is likely a cross-origin error.");
        });
    };
  });

  // --- Initialization ---
  populateDeviceList();
  switchTab("presets");
  updateActiveDeviceUI();
  loadAndScaleIframe();
  new ResizeObserver(loadAndScaleIframe).observe(previewArea);
});
