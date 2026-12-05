import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="grid w-full grid-cols-[3.5rem_1fr_3.5rem] items-center rounded-3xl border border-white/70 bg-white/45 px-3 py-[18px] text-[15px] font-semibold text-stone-800 shadow-[0_1px_2px_rgb(120_60_20/0.04),0_10px_30px_-14px_rgb(160_80_30/0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_1px_2px_rgb(120_60_20/0.05),0_14px_34px_-14px_rgb(160_80_30/0.32)] active:translate-y-0 active:bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* 왼쪽 빈 칸은 제목이 카드 정중앙에 오도록 오른쪽 클릭 수와 균형을 맞춘다. */}
      <span aria-hidden="true" />
      <span className="truncate text-center">{link.title}</span>
      <span className="pr-2 text-right text-xs font-medium tabular-nums text-stone-400">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
