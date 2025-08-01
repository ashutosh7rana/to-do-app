import React, { useContext } from "react";
import TaskContext from "../../store/task-context";

const TaskList = ({onRemove, onDone, onEdit}) => {
    const [editId, setEditId] = React.useState(null);
    const [editedText, setEditedText] = React.useState("");
    const taskCtx = useContext(TaskContext);

const onRemoveTrigger = (e) => {
    e.preventDefault();
        onRemove(e.target.id); // Trigger the remove handler with the index
};

const onDoneTrigger = (e) => {
    e.preventDefault();
        onDone(e.target.id); // Trigger the remove handler with the index
};

const onEditTrigger = (e) => {
    e.preventDefault();
    console.log(taskCtx.tasks, e.target.id);
    setEditId(e.target.id); // Toggle the edit state
}

const saveEditTrigger = (index) => {
    console.log(editedText);
    onEdit(index, editedText); // Trigger the edit handler with the index
    setEditId(null); // Reset the edit state
    setEditedText(""); // Clear the edited text
}

  return (
    <div className="task-list">
        <ul>
            {taskCtx.tasks.length && taskCtx.tasks.map((task) => (
                <React.Fragment key={task.id}>
                    {editId == task.id ? <input
                    id={task.id} type="text" 
                    defaultValue={task.name} 
                    onChange={e => setEditedText(e.target.value)}
                    onBlur={saveEditTrigger}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEditTrigger(task.id);
                    }} autoFocus/>
                    : <li style={{
                            cursor: 'pointer',
                            textDecoration: task.isDone ? 'line-through' : 'none'
                        }}>{task.name}</li>}
                    {!task.isDone ? <button id={task.id} onClick={onDoneTrigger}>Done</button> : <button id={task.id} onClick={onDoneTrigger}>Undone</button>}
                    <button id={task.id} onClick={onEditTrigger}>Edit</button>
                    <button id={task.id} onClick={onRemoveTrigger}>Remove</button>
                </React.Fragment>
            ))}
        </ul>
    </div>
  );
}

export default TaskList;