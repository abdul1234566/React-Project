import React, { useState } from 'react'

const Todo = () => {
    let [todos, setTodos]=useState([])


    const addTask = ()=>{
        let newTask = document.getElementById("task").value;
        if(newTask == "") {
            alert("Cannot and an empty task")
        }else{
            setTodos([...todos,newTask])
            alert("Task added successfully.")
        }
    }
    const deleteTask = (index)=>{
        let newTodo= todos.filter((task, i)=>{
            return index != i
        })

        const edittask = (index)=>{
            let newTodo= todos.filter((task,i)=>{
                return index != i
            })
        }

        setTodos(newTodo)}
        // console.log("Deleting a task , index")
  return (
    <>
    <div>
      <input type="text" placeholder='Enter a task ' id='task' />
      <button onClick={addTask}>Add Task</button>
    </div>

    <ul>
        <h1>Showing our todo list</h1>
        {
            todos.length > 0 ?
            todos.map((task,index)=>{return (<li key={index}>{task}
                <button onClick={()=>{edittask(index)}}>Edit</button>
                <button onClick={()=>{deleteTask(index)}}>Delete</button>
                </li>)
            }) : <h1>No tasks yet</h1>
        }
    </ul>
    </>
  )
}

export default Todo
