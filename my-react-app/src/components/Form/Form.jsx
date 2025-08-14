import { useState } from "react"

const Form = () => {
    const [taskInput, setTaskInput] = useState("")
    const [tasks, setTasks] = useState([])
    
    const sendForm = (e) => {
        e.preventDefault()
        setTasks([...tasks, taskInput])
        setTaskInput("")
    }
    
    const handleDelete = (id) => {
        const taskFiltered = tasks.filter((task, index) => id !== index)
        setTasks(taskFiltered)
    }


    return (
        <>
        <form onSubmit={(e) => sendForm(e)}>
            <input type="text" 
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder="Ingresa una tarea"
                value={taskInput}
            />
            <button type="submit">Agregar</button>
        </form>
            {tasks.length > 0 && tasks.map((task, index) => (
        <>
                <li key={index}>{task}</li>
                <button onClick={() => handleDelete(index)}>Delete</button>
        </>    
        )
        )}
        </>
    )
}
export default Form