"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

export default function TodoDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const {
    isPending,
    error,
    data: todo,
  } = useQuery({
    queryKey: ["todo", id],
    queryFn: async () => {
      const response = await fetch(`http://localhost:4000/todos/${id}`);
      const data = await response.json();

      return data;
    },
    gcTime: 1000 * 60 * 10,
  });

  if (isPending) {
    return <>로딩중 입니다.</>;
  }
  if (error) {
    return <>오류가 났습니다.</>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto mt-8">
        <button
          onClick={() => router.push("/")}
          className="mb-4 px-4 py-2 bg-gray-200 rounded"
        >
          ← 목록으로 돌아가기
        </button>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-4">할 일 상세</h1>

          <div className="mb-4">
            <h2 className="text-lg font-semibold">제목</h2>
            <p className="mt-2 p-2 bg-gray-100 rounded">{todo?.title}</p>
          </div>

          <div className="mb-4">
            <h2 className="text-lg font-semibold">상태</h2>
            <p className="mt-2 p-2 bg-gray-100 rounded">
              {todo?.completed ? "완료됨" : "미완료"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
