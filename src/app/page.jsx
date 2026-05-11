"use client";

import { useEffect, useState } from "react";
import TodoList from "./_components/TodoList";
import { fetchTodos } from "../api/todos";
import { useQuery } from "@tanstack/react-query";
import TodoForm from "./_components/TodoForm";

export default function Home() {
  // const [todos, setTodos] = useState([]);
  // const [isLoading, setIsLoading] = useState(true);
  // const [error, setError] = useState(null);

  // const loadTodos = async () => {
  //   // TODO: 할 일 목록을 가져오는 로직 추가
  //   // - initialTodos 제거하고 초기값 빈 배열 [] 적용
  //   // - useEffect 콜백 함수 내에서 사용
  //   // - fetchTodos 함수 호출

  //   try {
  //     setIsLoading(true);
  //     const data = await fetchTodos();
  //     setTodos(data);
  //   } catch (error) {
  //     console.error(error);
  //     setError("할 일 목록을 불러오지 못했습니다.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   loadTodos();
  // }, []);

  // if (isLoading) {
  //   return (
  //     <div className="container mx-auto px-4 py-8 text-center">로딩 중...</div>
  //   );
  // }

  // if (error) {
  //   return (
  //     <div className="container mx-auto px-4 py-8 text-center text-red-500">
  //       {error}
  //     </div>
  //   );
  // }

  const {
    isPending,
    error,
    data: todos,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const response = await fetch("http://localhost:4000/todos");
      const data = await response.json();

      return data;
    },
  });

  if (isPending) {
    return <>로딩중...</>;
  }

  if (error) {
    return <>에러입니다.</>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">투두리스트</h1>
      <div className="max-w-md mx-auto mt-8">
        <TodoForm />
        <h2 className="text-2xl font-bold mb-4">할 일 목록</h2>
        <TodoList todos={todos} />
      </div>
    </div>
  );
}
