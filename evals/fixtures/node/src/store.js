export function createStore() {
  const items = [];
  return {
    add(item) { items.push(item); },
    list() { return [...items]; }
  };
}
