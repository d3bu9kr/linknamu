import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-7 pt-16 pb-10 sm:px-6 sm:pt-24">
      <ProfileHeader profile={profile} />
      <ul className="mt-12 flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
      <footer className="mt-auto pt-16 text-center text-xs tracking-wide text-stone-400">링크나무</footer>
    </main>
  );
}
