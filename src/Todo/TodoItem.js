
const TodoItem = ({ todo, onComplete, onDelete }) => {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="todo-text">
        <p>{todo.text}</p>
      </div>
      <div className="todo-actions">
      {
        !todo.completed ? 
        <>
            <button className="complete-btn" onClick={onComplete}>Complete</button>
            <button className="delete-btn" onClick={onDelete}>Remove</button>
        </> 
        :        
            <button className="delete-btn" onClick={onDelete}>Remove</button>
      }
      </div>
    </div>
  );
};

export default TodoItem;
