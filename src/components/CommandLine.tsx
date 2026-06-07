/** A static terminal prompt line: `rameez@portfolio:~$ <cmd>` */
export function CommandLine({
  cmd,
  className = "",
}: {
  cmd: string;
  className?: string;
}) {
  return (
    <p className={`text-sm sm:text-base ${className}`}>
      <span className="text-term-greendim">rameez@portfolio</span>
      <span className="text-term-dim">:</span>
      <span className="text-term-amber">~</span>
      <span className="text-term-dim">$ </span>
      <span className="text-term-green glow-soft">{cmd}</span>
    </p>
  );
}
