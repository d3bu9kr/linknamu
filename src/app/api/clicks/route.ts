import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const validIds = new Set(links.map((link) => link.id));

/** 링크 클릭 1회를 기록한다. body: { "id": "github" } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }

  if (typeof id !== "string" || !validIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    await clicks.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}

/** 링크별 클릭 수를 조회한다. 예: { "github": 12, "blog": 3 } */
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: [...validIds] } }).toArray();
    const counts = Object.fromEntries(links.map((link) => [link.id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;
    return Response.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
