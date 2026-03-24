export function initUI() {
  const sizeNormalBtn = document.getElementById("sizeNormal");
  const sizeResponsiveBtn = document.getElementById("sizeResponsive");
  const diffEasyBtn = document.getElementById("diffEasy");
  const diffNormalBtn = document.getElementById("diffNormal");
  const diffHardBtn = document.getElementById("diffHard");
  const skinPanel = document.getElementById("skinPanel");
  const skinHighscoreDisplay = document.getElementById("skinHighscoreDisplay");
  const skinPreviewLabel = document.getElementById("skinPreviewLabel");
  const skinPreviewCanvas = document.getElementById("skinPreview");

  // Return DOM references for use in main modules if needed.
  return {
    sizeNormalBtn,
    sizeResponsiveBtn,
    diffEasyBtn,
    diffNormalBtn,
    diffHardBtn,
    skinPanel,
    skinHighscoreDisplay,
    skinPreviewLabel,
    skinPreviewCanvas
  };
}