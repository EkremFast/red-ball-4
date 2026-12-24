// Local stand-in for the Poki SDK. The game calls these functions through
// unity/framework.js. No ads, no tracking, no network.
{
  const nothing = () => {};

  window.PokiSDK = {
    init: () => Promise.resolve(),
    isAdBlocked: () => false,
    getLanguage: () => (navigator.language || "en").slice(0, 2),
    getURLParam: (name) => {
      const params = new URLSearchParams(location.search);
      return params.get("gd" + name) || params.get(name) || "";
    },

    // Ad breaks finish at once, as they did in the original package.
    commercialBreak: () => Promise.resolve(),
    rewardedBreak: () => Promise.resolve(true), // true = give the reward
    shareableURL: () => Promise.resolve(location.href),

    displayAd: nothing,
    destroyAd: nothing,
    customEvent: nothing,
    logError: (message) => console.error("[game]", message),
    gameLoadingStart: nothing,
    gameLoadingFinished: nothing,
    gameplayStart: nothing,
    gameplayStop: nothing,
  };

  // The game passes the name of its bridge object, then waits for messages on it.
  window.initPokiBridge = (bridge) => {
    if (!window.unityGame) {
      setTimeout(() => window.initPokiBridge(bridge), 100);
      return;
    }
    const send = (...message) => window.unityGame.SendMessage(bridge, ...message);

    window.commercialBreak = () =>
      PokiSDK.commercialBreak().then(() => send("commercialBreakCompleted"));
    window.rewardedBreak = () =>
      PokiSDK.rewardedBreak().then((ok) => send("rewardedBreakCompleted", String(ok)));
    window.shareableURL = (params) =>
      PokiSDK.shareableURL(params).then(
        (url) => send("shareableURLResolved", url),
        () => send("shareableURLRejected"),
      );

    send("ready");
  };
}
