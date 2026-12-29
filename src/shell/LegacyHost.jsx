import {Suspense, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import screens from '../features/registry';
import ErrorBoundary from './ErrorBoundary';
import {createBridge} from './legacyBridge';

export default function LegacyHost() {
  const frame = useRef(null);
  const [view, setView] = useState(null);

  function connect() {
    const win = frame.current.contentWindow;
    const page = win.document.getElementById('page');
    const host = win.document.createElement('div');
    const bridge = createBridge(win);
    let visit = 0;
    const sync = () => {
      if (page.childNodes.length === 1 && page.firstChild === host) return;
      const name = bridge.currentPage();
      if (!screens[name]) return setView(null);
      page.replaceChildren(host);
      setView({name, host, bridge, visit: ++visit});
    };
    new win.MutationObserver(sync).observe(page, {childList: true});
    sync();
  }

  const Screen = view && screens[view.name];
  return (<>
    <iframe ref={frame} onLoad={connect} title="Momento Jupiter" src="/legacy/Jupiter_10.html"
      style={{border: 0, width: '100vw', height: '100dvh', display: 'block'}}/>
    {view && createPortal(
      <ErrorBoundary key={view.visit}>
        <Suspense fallback="Loading…"><Screen bridge={view.bridge}/></Suspense>
      </ErrorBoundary>, view.host)}
  </>);
}
