import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-12 sm:py-16">
      <ProfileHeader profile={profile} />
      <ul className="mt-10 flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
      <footer className="mt-auto pt-12 text-center text-xs text-zinc-400">링크나무</footer>
    </main>
  );
}
