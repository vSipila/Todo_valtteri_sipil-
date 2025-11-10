import { useEffect, useState } from "react"
import { useUser } from "./context/userUser"         
import axios from "axios"
import Row from "./assets/components/Row" 

const url = import.meta.env.VITE_API_URL || "http://localhost:3001"

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])
  const { user } = useUser()

  
  useEffect(() => {
    axios
      .get(url)
      .then((response) => {
        setTasks(response.data)
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error)
      })
  }, [])


  const addTask = () => {
    const headers = { headers: { Authorization: user.token } }
    const newTask = { description: task }

    axios
      .post(url + "/create", { task: newTask }, headers)
      .then((response) => {
        setTasks([...tasks, response.data])
        setTask("")
      })
      .catch((error) => {
        console.error("Error adding task:", error)
      })
  }

  const deleteTask = (deleted) => {
    const headers = { headers: { Authorization: user.token } }
    axios
      .delete(url + "/delete/" + deleted, headers)
      .then(() => {
        setTasks(tasks.filter((item) => item.id !== deleted))
      })
      .catch((error) => {
        console.error("Error deleting task:", error)
      })
  }

  return (
    <div>
      <h2>Welcome, {user?.email || "Guest"}</h2>
      <input
        placeholder="Enter a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <div>
        {tasks.map((item) => (
          <Row key={item.id} task={item} deleteTask={deleteTask} />
        ))}
      </div>
    </div>
  )
}


export default App