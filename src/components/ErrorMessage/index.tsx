interface ErrorMessageType {
  message: string;
}
const ErrorMessage = ({ message }: ErrorMessageType) => {
  return (
    <div className=" text-red-800 text-xs font-semibold mt-1">{message}</div>
  );
};

export default ErrorMessage;
