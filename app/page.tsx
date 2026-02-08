"use client";
import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { TodoList } from "../components/TodoList";
import { todo } from "../types/todo";

export default function Home() {
  const appName = "ToDoアプリ";
  const appText = "これはタスク管理アプリです";
  const [inputValue, setInputValue] = useState<string>("");
  const [todos, setTodos] = useState<todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch("/api/todos");

        if (!response.ok) {
          throw new Error("データの取得に失敗しました")
        }
        const data = await response.json();
        setTodos(data);

      } catch(err) {
          setError("エラーが発生しました。再読み込みしてください。");
      } finally {
          setIsLoading(false);
      }};

    fetchTodos();
  }, []);

  const deleteTodo = async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("データの削除に失敗しました")
    }

    const newTodo = todos.filter((todo) => todo.id !== id);
    setTodos(newTodo);

    } catch(err) {
      setError("エラーが発生しました。再読み込みしてください。");
    } finally {
      setIsLoading(false);
    }
  }

  const checkTodo = async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const todo = todos.find((t) => t.id === id);
      const response = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify( {completed: !todo?.completed}),
    });

    if (!response.ok) {
      throw new Error("データの更新に失敗しました")
    }

    const newTodo = todos.map(
      (t) => t.id === id ? {...t, completed: !t.completed} : t);
    setTodos(newTodo);
  } catch (err) {
      setError("エラーが発生しました。再読み込みしてください。");
  } finally {
    setIsLoading(false);
  }}

  const editTitle = async (id: string, editTitle: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`/api/todos/${id}`,{
      method: "PATCH",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ title: editTitle }),
    });

    if (!response.ok) {
      throw new Error("データの更新に失敗しました")
    }

    const newTitle = todos.map(
      (t) => t.id === id ? {...t, title: editTitle} : t);
    setTodos(newTitle);
  } catch (err) {
      setError("エラーが発生しました。再読み込みしてください。");
  } finally {
    setIsLoading(false);
  }
  }

  return (
    <main className={"md:max-w-md md:mx-auto px-4 w-full"}>
      <Header title={appName} comment={appText} />

      <form className={"flex flex-col md:flex-row gap-2"} onSubmit={async (e) =>
        {
          try {
          e.preventDefault();
          setError("");

          if (inputValue.trim() === "") {
            return;
          }

          const response = await fetch("/api/todos", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ title: inputValue }),
          });

          if (!response.ok) {
            throw new Error("データの追加に失敗しました")
          }

          const newTodo = await response.json();
          setTodos([...todos, newTodo]);
        } catch (err) {
          setError("エラーが発生しました。再読み込みしてください。");
        } finally {
          setInputValue("");
        }}
      }>

        <input
          className={"border rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"}
          value={inputValue} onChange={(e) => setInputValue(e.target.value)}>
        </input>

        <button className={"bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"}
          disabled={inputValue.trim() === ""}>
          Todo を追加
        </button>
      </form>

      <div className="flex gap-2 my-4">
        <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
            All ({todos.length})
        </button>
        <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 rounded ${filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
            Active ({todos.filter((todo) => !todo.completed).length})
        </button>
        <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded ${filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
            Completed ({todos.filter((todo) => todo.completed).length})
        </button>
      </div>

      {isLoading? (<p className="text-center text-gray-500 py-4">読み込み中...</p>
      ) : error ? (<p className="text-center text-red-500 py-4">{error}</p>
      ) : (<TodoList todos={filteredTodos} deleteTodoProps={deleteTodo} checkTodoProps={checkTodo} editTitleProps={editTitle}/>
      )}

    </main>
  );
}
