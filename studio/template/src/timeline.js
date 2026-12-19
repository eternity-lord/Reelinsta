window.seek = async t => {
  const scene = project.scenes.find(s => s.start <= t && t < s.end);
  title(scene?.text ?? '');
  if (!scene) return;
  camera(t - scene.start);
  transition(scene.end - t);
  effects(t);
};
