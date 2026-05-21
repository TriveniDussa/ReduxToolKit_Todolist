import { createSlice } from '@reduxjs/toolkit';

let todoSlice = createSlice({

    name: "todo",

    initialState: {
        arr: [
            "I want to attend class at 6pm",
            "I wnat to eat food",
            "I wnat to play games"
        ]
    },

    reducers: {

        addTodo: function (state, action) {

            state.arr.push(action.payload);
        },

        deleteTodo: function (state, action) {

            state.arr.splice(action.payload, 1)
        },

        editTodo: function (state, action) {

            state.arr[action.payload.index] = action.payload.value;
        }

    }

});

let { addTodo, deleteTodo, editTodo } = todoSlice.actions;

export { addTodo, deleteTodo, editTodo };

export default todoSlice;