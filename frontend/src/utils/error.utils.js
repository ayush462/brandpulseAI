export const getErrorMessage = (error) => {

  if (!error) {
    return "An unexpected error occurred.";
  }

  if (typeof error === "string") {
    return error;
  }

  if (error.code === "ECONNABORTED") {
    return "Request timed out. Please try again.";
  }

  if (error.code === "ERR_NETWORK") {
    return "Unable to connect to the server.";
  }

  const status = error.response?.status;

  const messages = {
    400: "Invalid request.",
    401: "Your session has expired. Please log in.",
    403: "You do not have permission.",
    404: "Requested resource was not found.",
    409: "This resource already exists.",
    422: "Please check your input.",
    429: "Too many requests. Please try again later.",
    500: "Something went wrong on the server.",
    502: "Server is temporarily unavailable.",
    503: "Service is temporarily unavailable.",
    504: "The server took too long to respond.",
  };

  if (status >= 500) {
    return messages[status] || "Server error.";
  }

  const backendMessage = error.response?.data?.message;

  if (typeof backendMessage === "string") {
    return backendMessage;
  }

  return (
    messages[status] ||
    error.message ||
    "Something went wrong."
  );

};