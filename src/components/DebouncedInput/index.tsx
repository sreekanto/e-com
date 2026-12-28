import { useEffect, useState } from "react";

interface DebouncedInputProps
  extends Omit<React.ComponentProps<"input">, "value" | "onChange" | "onBlur"> {
  value: string;
  onCommit: (value: string) => void;
}

const DELAY_MS = 200;

/**
 * A text input for values that live in the URL. The URL updates a moment after
 * each keystroke, so binding an input to it directly loses letters when someone
 * types fast. This keeps the typed text locally and reports it once typing
 * pauses (or the input loses focus).
 */
const DebouncedInput = ({
  value,
  onCommit,
  ...inputProps
}: DebouncedInputProps) => {
  const [text, setText] = useState(value);
  const [committed, setCommitted] = useState(value);
  const [lastValue, setLastValue] = useState(value);

  // The value changed. If it isn't just our own commit coming back, someone
  // else changed it ("Clear all", browser Back), so show the new value.
  if (value !== lastValue) {
    setLastValue(value);
    if (value !== committed) {
      setCommitted(value);
      setText(value);
    }
  }

  const commit = () => {
    if (text === committed) return;
    setCommitted(text);
    onCommit(text);
  };

  useEffect(() => {
    if (text === committed) return;
    const timer = setTimeout(() => {
      setCommitted(text);
      onCommit(text);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, [text, committed, onCommit]);

  return (
    <input
      {...inputProps}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={commit}
    />
  );
};

export default DebouncedInput;
