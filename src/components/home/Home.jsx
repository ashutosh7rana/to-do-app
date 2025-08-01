import TaskList from '../tasklist/TaskList';
import {  useState } from 'react';
import './Home.css'
import TaskContext from '../../store/task-context';

const Home = () => {
    const [taskList, setTaskList] = useState({
        tasks: []
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setTaskList({ tasks: [...taskList.tasks, {
            id: taskList.tasks.length + 1, 
            name: e.target[0].value,
            isDone: false
        }]}); // Add the task to the context
        e.target.reset(); // Reset the form input
    };

    const onRemoveHandler = (index) => {
        const updatedTasks = taskList.tasks.filter(i => i.id != index);
        setTaskList({ tasks: [...updatedTasks] }); // Update the context with the new task list
    };

    const onDoneHandler = (index) => {
        const updatedTasks = taskList.tasks.map(task => 
            task.id == index ? { ...task, isDone: !task.isDone } : task
        );
        setTaskList({ tasks: [...updatedTasks] }); // Update the context with the new task list
        console.log(updatedTasks);
    }

    const onEditHandler = (index, editedText) => {
        const taskToEdit = taskList.tasks.find(task => task.id == index);
        if (taskToEdit) {
            if (editedText) {
                const updatedTasks = taskList.tasks.map(task => 
                    task.id == index ? { ...task, name: editedText } : task
                );
                setTaskList({ tasks: [...updatedTasks] }); // Update the context with the new task list
            }
        }
    }

  return (
    <TaskContext.Provider value={taskList}>
    <div className="home">
        <h2>Add Task</h2>
        <form className='task-form' onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter task" />
            <button type="submit">Add</button>
        </form>
        <h2 className='task-list'>Task List</h2>
        <TaskList onRemove={onRemoveHandler} onDone={onDoneHandler} onEdit={onEditHandler}></TaskList>
    </div>
    </TaskContext.Provider>
  )
}

export default Home;