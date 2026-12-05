import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_2px_4px_rgb(120_60_20/0.06),0_16px_40px_-12px_rgb(160_80_30/0.35)] ring-1 ring-white/80">
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900">{profile.name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500">{profile.bio}</p>
    </header>
  );
}
