import { Component } from "react";

import {
  AlertTriangle,
  RefreshCw,
  Home,
} from "lucide-react";

import { Button } from "@/components/ui/button";


class ErrorBoundary extends Component {

  constructor(props) {

    super(props);

    this.state = {
      hasError: false,
      error: null,
    };

  }


  static getDerivedStateFromError(error) {

    return {
      hasError: true,
      error,
    };

  }


  componentDidCatch(error, errorInfo) {

    console.error(
      "BrandPulse React Error:",
      error,
      errorInfo
    );

  }


  handleReset = () => {

    this.setState({
      hasError: false,
      error: null,
    });

  };


  render() {

    if (!this.state.hasError) {

      return this.props.children;

    }


    return (

      <div className="flex min-h-80 w-full flex-col items-center justify-center gap-5 bg-background p-6 text-center text-foreground">

        <div className="flex size-20 items-center justify-center rounded-2xl bg-destructive/10">

          <AlertTriangle className="size-10 text-destructive" />

        </div>


        <div className="space-y-2">

          <h1 className="text-2xl font-bold">

            Something went wrong

          </h1>

          <p className="max-w-md text-sm text-muted-foreground">

            An unexpected error occurred.
            Please try again or return to your dashboard.

          </p>

        </div>


        {import.meta.env.DEV && (

          <pre className="max-h-48 w-full max-w-xl overflow-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4 text-left text-xs text-destructive">

            {this.state.error?.message}

          </pre>

        )}


        <div className="flex flex-wrap justify-center gap-3">

          <Button onClick={this.handleReset}>

            <RefreshCw className="size-4" />

            Try Again

          </Button>


          <Button
            variant="outline"
            onClick={() => window.location.reload()}
          >

            Reload Page

          </Button>


          <Button
            variant="ghost"
            onClick={() =>
              window.location.assign("/dashboard")
            }
          >

            <Home className="size-4" />

            Dashboard

          </Button>

        </div>

      </div>

    );

  }

}

export default ErrorBoundary;