type Props = { id: string; heading: string; sub?: string };

export function SectionHeader({ id, heading, sub }: Props) {
  return (
    <header className="mb-10 md:mb-14">
      <h2 id={id} className="text-[clamp(2rem,4.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
        {heading}
      </h2>
      {sub ? <p className="mt-3 max-w-[56ch] text-lg text-fg-2">{sub}</p> : null}
    </header>
  );
}
