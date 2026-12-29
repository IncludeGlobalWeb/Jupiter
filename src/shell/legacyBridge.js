// The only file that touches the prototype's globals.
export function createBridge(win) {
  return {
    currentPage: () => win.eval('cur'),
    read: expr => JSON.parse(win.eval(`JSON.stringify(${expr})`)),
  };
}
