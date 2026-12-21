import { getTodos } from "@/server/todos";

export async function GET() {
  return Response.json(await getTodos());
}
