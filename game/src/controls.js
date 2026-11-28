export function bindControls(scene, act) {
  const keys = { ArrowUp:'up', KeyW:'up', ArrowDown:'down', KeyS:'down',
    Space:'jump', Enter:'start', KeyR:'restart', KeyM:'mute' };
  scene.input.keyboard.on('keydown', event => {
    if (!keys[event.code]) return;
    event.preventDefault();
    if (!event.repeat) act(keys[event.code]);
  });
  scene.input.on('pointerdown', pointer => act('click', pointer));
}
