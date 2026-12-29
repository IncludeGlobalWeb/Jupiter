import {Component} from 'react';
export default class ErrorBoundary extends Component {
  state = {failed: false};
  static getDerivedStateFromError() { return {failed: true}; }
  render() {
    return this.state.failed ? <p>This screen failed to load. Open it again from the menu.</p> : this.props.children;
  }
}
