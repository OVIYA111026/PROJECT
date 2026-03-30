interface InlineErrorProps {
  message: string;
}

export default function InlineError({ message }: InlineErrorProps) {
  return (
    <p
      role="alert"
      style={{
        color: '#D32F2F',
        fontSize: '14px',
        marginTop: '4px',
        marginBottom: 0,
      }}
    >
      {message}
    </p>
  );
}
