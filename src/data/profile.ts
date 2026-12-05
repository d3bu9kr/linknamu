export type Profile = {
  name: string;
  bio: string;
  image: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID (영문 소문자, 숫자, 하이픈) */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "박경수",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/d3bu9kr" },
  { id: "blog", title: "✍️ 블로그", url: "https://indieblog.net" },
  { id: "email", title: "📬 이메일", url: "mailto:peacebaro@gmail.com" },
];
