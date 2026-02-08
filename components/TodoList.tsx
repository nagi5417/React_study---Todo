import { TodoItem } from "../components/TodoItem";
import { todo } from "../types/todo";

type TodoListProps = {
  todos: todo[];
  deleteTodoProps: (id: string) => void;
  checkTodoProps: (id: string) => void;
  editTitleProps: (id: string, editTitle: string) => void;
};

export function TodoList(todoList: TodoListProps) {
  return (
    <ul>
      {todoList.todos.map((todo) => (
        <TodoItem
            id={todo.id}
            title={todo.title}
            completed={todo.completed}
            key={todo.id}
            deleteTodoProps={todoList.deleteTodoProps}
            checkTodoProps={todoList.checkTodoProps}
            editTitleProps={todoList.editTitleProps}
        />
      ))}
    </ul>
  );
}
