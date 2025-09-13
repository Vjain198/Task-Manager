import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  deletedItems: [],
  filters: "All",
  completed: false,
};
export const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text) => {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false,
          },
        };
      },
    },
    deleteTask: (state, action) => {
      const deleteditem = state.items.find(
        (item) => item.id === action.payload
      );
      state.deletedItems.push(deleteditem);
      state.items = state.items.filter((item) => item.id != action.payload);
    },
    toggleTask: (state, action) => {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    filterTask: (state, action) => {
      state.filters = action.payload;
    },
  },
});

export const { addTask, deleteTask, toggleTask, filterTask } =
  taskSlice.actions;
export default taskSlice.reducer;
