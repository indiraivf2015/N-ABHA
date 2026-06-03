export function AnswerFirstBlock({ children }: { children: string }) {
  return (
    <p className="font-body text-base sm:text-lg text-foreground leading-relaxed max-w-3xl mb-10">
      {children}
    </p>
  );
}
