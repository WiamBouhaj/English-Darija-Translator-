// Juste cette ligne - ouvre le side panel quand on clique sur l'icône
chrome.action.onClicked.addListener(() => {
  chrome.sidePanel.open();
});