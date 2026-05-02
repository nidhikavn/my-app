
import { useDispatch, useSelector } from "react-redux"
import { Button } from "@/components/ui/button"
import { setInput, addTodo, toggleTodo, deleteTodo } from "./store"
import type { RootState } from "./store"

export function App() {
  const dispatch = useDispatch()
  const { todos, input } = useSelector((state: RootState) => state.todos)

  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <h1 className="font-medium">Todo App</h1>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => dispatch(setInput(e.target.value))}
            placeholder="Add a new todo"
            className="flex-1 rounded border px-3 py-2"
          />
          <Button onClick={() => dispatch(addTodo())}>Add</Button>
        </div>

        <ul className="space-y-2">
          {todos.map(todo => (
            <li key={todo.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
              />
              <span className={todo.completed ? "line-through" : ""}>
                {todo.text}
              </span>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => dispatch(deleteTodo(todo.id))}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>

        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}

export default App
