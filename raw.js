import { devices } from "./devices.js";
document.addEventListener("DOMContentLoaded", () => {
  // --- Constants & Elements ---
  const VIEWPORT_MARGIN = 0.95;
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
  const targetUrl = new URL(document.querySelector(".target-info a").href); // Get the target URL

  // --- NEW: Function to load iframe content via proxy ---
  async function loadIframeContent() {
    try {
      // Show some loading indicator if you have one
      iframe.style.visibility = "hidden";

      const proxyUrl = `/proxy?url=${encodeURIComponent(targetUrl.href)}`;
      const response = await fetch(proxyUrl);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch from proxy: ${response.statusText} ${targetUrl.href}`
        );
      }

      let html = await response.text();

      // CRITICAL STEP: Fix relative paths (CSS, JS, images) by adding a <base> tag.
      const baseTag = `<base href="${targetUrl.origin}">`;
      html = html.replace(/(<head[^>]*>)/i, `$1${baseTag}`);

      iframe.srcdoc = html;
      iframe.style.visibility = "visible";
    } catch (error) {
      console.error("Failed to load iframe content:", error);
      iframe.srcdoc = `<html><body><h2>Failed to load content</h2><p>${error.message}</p></body></html>`;
      iframe.style.visibility = "visible";
    }
  }

  // --- THIS IS THE ONLY FUNCTION THAT CHANGES ---
  function updatePreviewSize() {
    if (!currentDevice) return;
    if (!currentDevice.portrait && currentDevice.landscape) {
      isLandscape = true;
    }
    setOrientationUI();

    const orientationData = isLandscape
      ? currentDevice.landscape
      : currentDevice.portrait;
    if (!orientationData) return;

    const availableWidth = previewArea.clientWidth;
    const availableHeight = previewArea.clientHeight;
    if (availableWidth === 0 || availableHeight === 0) return;

    // USE `transform: scale()` on the container. This is our best bet with srcdoc.
    previewContainer.style.width = `${orientationData.outlineWidth}px`;
    previewContainer.style.height = `${orientationData.outlineHeight}px`;
    deviceOutline.src = orientationData.outline;

    iframe.style.width = `${orientationData.screenWidth}px`;
    iframe.style.height = `${orientationData.screenHeight}px`;
    iframe.style.left = `${orientationData.screenX}px`;
    iframe.style.top = `${orientationData.screenY}px`;

    const scale = Math.min(
      (availableWidth * 0.95) / orientationData.outlineWidth,
      (availableHeight * 0.95) / orientationData.outlineHeight,
      1
    );
    previewContainer.style.transform = `scale(${scale})`;
    previewContainer.style.zoom = 1; // Reset zoom
  }
  function populateDeviceList() {
    // This is the missing function that draws the devices

    deviceListContainer.innerHTML = devices

      .map(
        (device) => `

      <div class="device-item" data-name="${device.name}">

        <img src="${device.outline}" alt="${device.name}" style="height: 40px; width: auto; filter: invert(0.8);">

        <div class="device-info">

          <span class="device-name">${device.name}</span>

          <span class="device-dims">${device.screenWidth} x ${device.screenHeight}</span>

        </div>

      </div>

    `
      )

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
  } // --- EVENT LISTENERS (These were also likely missing) ---

  tabContainer.addEventListener("click", (e) => {
    if (e.target.matches(".tab-btn")) {
      switchTab(e.target.dataset.tab);
    }
  });

  // NEW function to handle button active state
  function setOrientationUI() {
    portraitBtn.classList.toggle("active", !isLandscape);
    landscapeBtn.classList.toggle("active", isLandscape);

    // Disable buttons if an orientation is not available
    portraitBtn.disabled = !currentDevice.portrait;
    landscapeBtn.disabled = !currentDevice.landscape;
  }

  // --- EVENT LISTENERS ---

  tabContainer.addEventListener("click", (e) => {
    /* ... unchanged ... */
  });
  deviceListContainer.addEventListener("click", (e) => {
    const deviceItem = e.target.closest(".device-item");
    if (deviceItem) {
      currentDevice = devices.find((d) => d.name === deviceItem.dataset.name);
      // Default to portrait if available, otherwise landscape
      isLandscape = !currentDevice.portrait && currentDevice.landscape;
      updateActiveDeviceUI();
      updatePreviewSize();
    }
  });
  setCustomSizeBtn.addEventListener("click", () => {
    /* ... unchanged ... */
  });

  // UPDATED P/L button listeners
  portraitBtn.addEventListener("click", () => {
    if (isLandscape && currentDevice.portrait) {
      isLandscape = false;
      updatePreviewSize();
    }
  });
  landscapeBtn.addEventListener("click", () => {
    if (!isLandscape && currentDevice.landscape) {
      isLandscape = true;
      updatePreviewSize();
    }
  });

  // --- UPDATED Screenshot Logic ---
  captureBtn.addEventListener("click", () => {
    if (!currentDevice) return;

    const orientationData = isLandscape
      ? currentDevice.landscape
      : currentDevice.portrait;
    if (!orientationData) {
      alert("No valid orientation data for screenshot.");
      return;
    }

    // ... (rest of screenshot logic is mostly the same, just uses orientationData)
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
          finalCtx.drawImage(outlineImg, 0, 0);
          const link = document.createElement("a");
          link.download = `devemu-capture-${currentDevice.name.replace(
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
  loadIframeContent(); // <-- NEW: Call the new loading function
  switchTab("presets");
  setTimeout(updatePreviewSize, 0);
  new ResizeObserver(updatePreviewSize).observe(previewArea);

  // --- PASTE UNCHANGED HELPER FUNCTIONS HERE ---
  function populateDeviceList() {
    deviceListContainer.innerHTML = devices
      .map((device) => {
        // Use portrait outline for the small icon if it exists, otherwise landscape
        const iconSrc = device.portrait
          ? device.portrait.outline
          : device.landscape.outline;
        return `
      <div class="device-item" data-name="${device.name}">
        <img src="${iconSrc}" alt="${
          device.name
        }" style="height: 40px; width: auto; filter: invert(0.8);">
        <div class="device-info">
          <span class="device-name">${device.name}</span>
          <span class="device-dims">${
            device.portrait
              ? device.portrait.screenWidth
              : device.landscape.screenWidth
          } x ${
          device.portrait
            ? device.portrait.screenHeight
            : device.landscape.screenHeight
        }</span>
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
});
