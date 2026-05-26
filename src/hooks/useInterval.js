export function startInterval(callback, ms) {
  callback();
  const id = window.setInterval(callback, ms);
  return () => window.clearInterval(id);
}
