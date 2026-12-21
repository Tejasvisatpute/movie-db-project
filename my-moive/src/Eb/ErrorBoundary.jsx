import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    console.log(error, errorInfo);
  }
  
render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <img src="https://tse1.mm.bing.net/th/id/OIP.X7k9msGJwK_d1H_NLDxA7wHaHa?r=0&pid=Api&h=220&P=0"  />
    }
    
return this.props.children; 
  }
}
export default ErrorBoundary