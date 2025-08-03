import React from 'react';
import './App.css';
import { Todo } from './model/model';
import InputField from './component/InputField';
import TodoList from './component/TodoList';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';

function App() {
  const [todo, setTodo] = React.useState<string>('');
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [completedTodos, setCompletedTodos] = React.useState<Todo[]>([]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();

    if (todo) {
      setTodos([
        ...todos, { id: Date.now(), todo, isDone: false }
      ]);
      setTodo('');
    }
  };

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) return;
    
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    // Create copies of the arrays
    const newTodos = Array.from(todos);
    const newCompletedTodos = Array.from(completedTodos);

    // Remove from source array
    const [itemToMove] = (source.droppableId === "TodosList" ? newTodos : newCompletedTodos).splice(source.index, 1);

    // Add to destination array
    if (destination.droppableId === "TodosList") {
      itemToMove.isDone = false;
      newTodos.splice(destination.index, 0, itemToMove);
    } else {
      itemToMove.isDone = true;
      newCompletedTodos.splice(destination.index, 0, itemToMove);
    }

    // Update state with new arrays
    setTodos(newTodos);
    setCompletedTodos(newCompletedTodos);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="App">
        <span className="heading">Taskify</span>
        <InputField todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
        <TodoList
          todos={todos}
          setTodos={setTodos}
          setCompletedTodos={setCompletedTodos}
          completedTodos={completedTodos} />
      </div>
    </DragDropContext>
  );
}



export default App;
