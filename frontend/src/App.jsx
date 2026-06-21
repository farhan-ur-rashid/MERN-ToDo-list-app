import {useState } from 'react'
import {BrowserRouter ,Routes, Route} from 'react-router-dom'
import './App.css'
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import EditTask from './pages/EditTask';

function App() {
    const [refresh, setRefresh] = useState(false);

  const updateTasks = () => {
    setRefresh(!refresh);
  }

  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={
              <>
           <TaskForm updateTasks={updateTasks}/>
           <TaskList refresh={refresh}/>
              </>
            
            }/>
            <Route path="/edit-task/:id" element={<EditTask />} />
          </Routes>

</BrowserRouter>
)

}  


export default App;