// Start der Spielecke.
var game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'spiel',
  width: W,
  height: H,
  backgroundColor: '#64b5f6',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  input: { activePointers: 2 },
  scene: [BootScene, MenuScene, FireScene, DriveScene, CountScene, PuzzleScene, MemoryScene, LadderScene, SearchScene, SortScene, StoriesScene, StoryScene]
});

// Für die Tests: Zugriff auf das Spiel.
window.__spielecke = game;

// Offline-Betrieb: Service Worker registrieren (nur über https oder localhost).
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js'); });
}

// Langes Drücken und Doppeltipp-Zoom im Spiel verhindern.
document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
