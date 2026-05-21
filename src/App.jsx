import React, { useState } from 'react'
import Form from './Form'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { deleteTodo, editTodo } from './store/todoSlice'

function App() {

  const data = useSelector((state) => state.todo)

  const dispatch = useDispatch()

  // Edit States
  const [editIndex, setEditIndex] = useState(null)
  const [editText, setEditText] = useState("")

  // Handle Edit
  function handleEdit(ind, item) {
    setEditIndex(ind)
    setEditText(item)
  }

  // Update Todo
  function updateTodo() {

    dispatch(
      editTodo({
        index: editIndex,
        value: editText
      })
    )

    setEditIndex(null)
    setEditText("")
  }

  // Todo List
  let result = data.arr.map((item, ind) => {

    return (

      <li key={ind}>

        {
          editIndex === ind ? (

            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <button
                className="update-btn"
                onClick={updateTodo}
              >
                Update
              </button>
            </>

          ) : (

            <>
              <span className="todo-text">
                {item}
              </span>

              <div className="btns">

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(ind, item)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => dispatch(deleteTodo(ind))}
                >
                  Delete
                </button>

              </div>
            </>

          )
        }

      </li>

    )
  })

  return (

    <div className="container">

      <h1 className="title">
        TO LIST
      </h1>

      <Form />

      <ul>
        {result}
      </ul>

    </div>

  )
}

export default App