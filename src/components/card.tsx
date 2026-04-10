import type { LucideIcon } from "lucide-react";

type Props = {
  Icon: LucideIcon;
  value: number;
  label: string;
};

export const MetricCard = ({ Icon, value, label }: Props) => {
  return (
    <div className="w-full h-xl bg-slate-900 border border-slate-500 flex flex-col justify-center items-center rounded-2xl text-zinc-300 py-6">
      <Icon size={32} className="text-slate-500" />
      <h5 className="my-2">{value}</h5>
      <small className="text-slate-500">{label}</small>
    </div>
  );
};
