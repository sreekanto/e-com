import { isAxiosError } from "axios";

/** True for 4xx answers: the request itself is wrong, so retrying won't help. */
export const isClientError = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return status !== undefined && status >= 400 && status < 500;
};

/** Turns a request error into a message a shopper can act on. */
export const getErrorMessage = (error: unknown): string => {
  if (isAxiosError(error)) {
    if (!error.response)
      return "We couldn't reach the server. Check your internet connection and try again.";
    if (error.response.status >= 500)
      return "The server has a problem right now. Please try again in a moment.";
    return `The request failed (error ${error.response.status}).`;
  }
  return error instanceof Error ? error.message : "Something went wrong.";
};
