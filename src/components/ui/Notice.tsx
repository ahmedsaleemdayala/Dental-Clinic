import type { ReactNode } from "react";

const tones = {
  info: "bg-mist text-ink",
  sample: "bg-sample text-sample-ink",
} as const;

interface NoticeProps {
  title: string;
  children: ReactNode;
  tone?: keyof typeof tones;
}

export function Notice({ title, children, tone = "info" }: NoticeProps) {
  return (
    <div className={`rounded-card p-5 ${tones[tone]}`}>
      <p className="font-semibold">{title}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}
