export default function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-[0.75rem] font-medium uppercase tracking-[0.3em] text-secondary font-body ${className}`}>
      {children}
    </span>
  );
}
