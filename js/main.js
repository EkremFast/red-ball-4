// Starts the game: sizes the canvas, shows progress, boots Unity.
{
  const MAX_RATIO = 24 / 9;
  const MIN_RATIO = 9 / 24;

  const byId = (id) => document.getElementById(id);
  const canvas = byId("game");
  const stage = byId("stage");

  const resize = () => {
    const w = innerWidth;
    const h = innerHeight;
    stage.style.width = Math.min(w, h * MAX_RATIO) + "px";
    stage.style.height = Math.min(h, w / MIN_RATIO) + "px";
  };

  const showProgress = (part) => {
    const percent = Math.floor(part * 100);
    byId("fill").style.width = percent + "%";
    byId("bar").setAttribute("aria-valuenow", percent);
    byId("status").textContent =
      part < 0.9 ? `Loading ${percent}% of 58 MB` : "Starting the game…";
  };

  const showError = (error) => {
    console.error(error);
    byId("status").textContent =
      "The game could not start. Reload the page, or try another browser. (" +
      (error?.message || error) + ")";
  };

  addEventListener("resize", resize);
  resize();

  // Keyboard input needs focus inside this frame.
  canvas.addEventListener("pointerdown", () => canvas.focus());

  if (typeof createUnityInstance !== "function") {
    showError("unity/loader.js did not load");
  } else {
    createUnityInstance(
      canvas,
      {
        dataUrl: "unity/game.data",
        frameworkUrl: "unity/framework.js",
        codeUrl: "unity/game.wasm",
        streamingAssetsUrl: "StreamingAssets",
        companyName: "Yohoho Games",
        productName: "Red Ball 4",
        productVersion: "1.08.03",
        showBanner: (message, type) => type === "error" && showError(message),
      },
      showProgress,
    )
      .then((game) => {
        window.unityGame = game;
        byId("loading").remove();
        canvas.focus();
      })
      .catch(showError);
  }
}
