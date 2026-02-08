"use client";
import { useState } from "react";

type TodoItemProps = {
    id: string;
    title: string;
    completed: boolean;
    deleteTodoProps: (id: string) => void;
    checkTodoProps: (id: string) => void;
    editTitleProps: (id: string, editTitle: string) => void;
}

export function TodoItem(todoItem: TodoItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todoItem.title);

    return (
        <>
            <li className={"flex items-center gap-3 py-3 border-b"}>
            <input type="checkbox" checked={todoItem.completed} onChange={() => todoItem.checkTodoProps(todoItem.id)}/>
                {isEditing?
                    <input className={"border rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                        if (e.key === "Enter") {
                                todoItem.editTitleProps(todoItem.id, editText);
                                setIsEditing(false);
                        };
                        if (e.key === "Escape") {
                            setEditText(todoItem.title);
                            setIsEditing(false);
                        };
                    }} /> :
                    <span
                        className={`flex-1 ${todoItem.completed? "line-through text-gray-400" : ""}`}
                        onDoubleClick={() => setIsEditing(true)}>
                            {todoItem.title}
                    </span>
                }
                <button className="text-red-500 hover:text-red-700 text-sm"
                    onClick={() => todoItem.deleteTodoProps(todoItem.id)}>削除
                </button>
            </li>
        </>
    )
}