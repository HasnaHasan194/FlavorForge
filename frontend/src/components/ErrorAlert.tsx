interface ErrorAlertProps {
  message: string;
  onDismiss?: () => void;
}

export function ErrorAlert({ message, onDismiss }: ErrorAlertProps) {
  return (
    <div
      className="bg-warm-error-bg border border-warm-error-border text-warm-error-text px-4 py-3 rounded-xl flex justify-between items-start gap-4 shadow-sm"
      role="alert"
    >
      <p>{message}</p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-brown-mid hover:text-brown-deep font-bold shrink-0"
          aria-label="Dismiss error"
        >
          ×
        </button>
      )}
    </div>
  );
}
