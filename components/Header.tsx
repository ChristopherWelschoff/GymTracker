type HeaderProps = {
  date?: Date;
  text?: string;
};

export default function Header({ date, text }: HeaderProps) {
  const formatDate = date?.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return (
    <header className="z-10 mt-6">
      <p className="text-sm text-muted ">{formatDate}</p>
      <h1 className="text-4xl font-bold tracking-wide">{text}</h1>
    </header>
  );
}
