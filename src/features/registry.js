import {lazy} from 'react';
// Key = menu label in the prototype. Add one line to move a screen to React.
export default {
  'Audit trail': lazy(() => import('./audit-trail')),
};
