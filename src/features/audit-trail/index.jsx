import {useEffect, useState} from 'react';
import {fetchAudit} from './api';
import css from './AuditTrail.css?inline';

export default function AuditTrail({bridge}) {
  const [header] = useState(() => bridge.read('head("Audit trail","Every simulated admin action is recorded here.")'));
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { fetchAudit(bridge).then(setRows, e => setError(e.message)); }, [bridge]);
  return (<div className="audit-trail">
    <style>{css}</style>
    <div dangerouslySetInnerHTML={{__html: header}}/>
    {error && <p role="alert">{error}</p>}
    {rows && <div className="card">{rows.map((r, i) =>
      <div className="row" key={i}><b>{r.time}</b><div>{r.who} · {r.action}<div className="h">{r.change}</div></div></div>)}
    </div>}
  </div>);
}
