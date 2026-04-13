import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const newTask = {
      id: Date.now(),
      description: text,
      isDone: false,
    };

    dispatch(addTask(newTask));
    setText("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nouvelle tâche"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Ajouter</button>
    </div>
  );
}

export default AddTask;