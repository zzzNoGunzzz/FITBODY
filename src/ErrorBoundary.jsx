import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Giữ lại thông tin để của sổ console/QA đọc được lỗi thực tế.
    console.error('FITBODY_UI_ERROR', error, info?.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error-boundary-fallback" role="alert">
          <strong>Đã có lỗi giao diện</strong>
          <span>{String(this.state.error?.message || this.state.error)}</span>
          <button type="button" onClick={() => this.setState({ error: null })}>Thử lại</button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
