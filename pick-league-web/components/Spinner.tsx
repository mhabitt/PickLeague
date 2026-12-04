interface Props {
  className?: string;
}

export default function Spinner({ className = 'w-5 h-5' }: Props) {
  return (
    <div
      className={`${className} border-2 border-current border-t-transparent rounded-full animate-spin`}
    />
  );
}
