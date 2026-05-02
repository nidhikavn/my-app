import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface TodoState {
  todos: Todo[]
  input: string
}

const initialState: TodoState = {
  todos: [],
  input: "",
}

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setInput: (state, action: PayloadAction<string>) => {
      state.input = action.payload
    },
    addTodo: (state) => {
      if (state.input.trim()) {
        state.todos.push({
          id: Date.now(),
          text: state.input,
          completed: false,
        })
        state.input = ""
      }
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find(t => t.id === action.payload)
      if (todo) todo.completed = !todo.completed
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter(t => t.id !== action.payload)
    },
  },
})

export const { setInput, addTodo, toggleTodo, deleteTodo } = todoSlice.actions

export const store = configureStore({
  reducer: {
    todos: todoSlice.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
