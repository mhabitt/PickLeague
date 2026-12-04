interface Props {
  message: string;
}

export default function ErrorMessage({ message }: Props) {
  return <p className="text-red-400 text-sm text-center py-4">{message}</p>;
}
