import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function StateNotice({ icon: Icon, title, description }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <Icon size={28} className="text-paper-300" />
      <p className="font-display text-lg">{title}</p>
      <p className="text-sm text-paper-300 max-w-sm">{description}</p>
    </div>
  );
}
