import ErrorMessage from "../ErrorMessage";

interface FormFieldProps extends React.ComponentProps<"input"> {
  /** Also used as the input's id. */
  name: string;
  label: string;
  error?: string;
}

/** A labelled input with its error message. Spread register("...") onto it. */
const FormField = ({
  name,
  label,
  error,
  className = "",
  ...inputProps
}: FormFieldProps) => (
  <div className={className}>
    <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      {...inputProps}
      id={name}
      name={name}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined}
      className="input"
    />
    {error && (
      <div id={`${name}-error`}>
        <ErrorMessage message={error} />
      </div>
    )}
  </div>
);

export default FormField;
