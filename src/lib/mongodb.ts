import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MongoDB 클라이언트를 재사용한다.
 * 개발 서버의 핫 리로드나 서버리스 환경에서 연결이 계속 늘어나지 않도록 전역에 보관한다.
 */
export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인).");
  }

  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo.mongoClientPromise;
}

export async function getClicksCollection() {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB ?? "linknamu";
  return client.db(dbName).collection<{ _id: string; count: number }>("clicks");
}
