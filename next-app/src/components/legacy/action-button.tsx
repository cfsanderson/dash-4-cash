type ActionButtonProps = {
  label: string;
  icon?: string;
  variant?: "slime" | "mint" | "salmon";
  submit?: boolean;
};

const variantClasses: Record<NonNullable<ActionButtonProps["variant"]>, string> = {
  slime: "bg-lime-300 text-slate-950 hover:bg-lime-200",
  mint: "bg-emerald-400 text-slate-950 hover:bg-emerald-300",
  salmon: "bg-rose-400 text-white hover:bg-rose-300",
};

export function ActionButton({ label, icon = "→", variant = "slime", submit = false }: ActionButtonProps) {
  return (
    <button
      type={submit ? "submit" : "button"}
      className={`group relative inline-flex h-11 w-48 overflow-hidden rounded-md font-semibold uppercase tracking-wide transition ${variantClasses[variant]}`}
    >
      <span className="flex w-[72%] items-center justify-center border-r border-black/20 transition group-hover:-translate-x-full">
        {label}
      </span>
      <span className="absolute right-0 flex h-full w-[28%] items-center justify-center text-lg transition group-hover:w-full">
        {icon}
      </span>
    </button>
  );
}
