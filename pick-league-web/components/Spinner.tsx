interface Props {
  className?: string;
}

export default function Spinner({ className = 'w-6 h-6' }: Props) {
  return (
    <div
      className={`${className} border-2 border-emerald-500 border-t-transparent rounded-full animate-spin`}
    />
  );
}
