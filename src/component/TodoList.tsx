import React from 'react'
import { Todo } from '../model/model';
import SingleTodo from './SingleTodo';
import { Droppable } from 'react-beautiful-dnd';    

interface props{
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
    setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
    completedTodos: Todo[];
}

const TodoList: React.FC<props> = ({
    todos,
    setTodos,
    setCompletedTodos,
    completedTodos
}) => {
    return (
        <div className="container">
            <Droppable droppableId="TodosList" type="TASK">
                {(provided, snapshot) => (
                    <div
                        className={`todos ${snapshot.isDraggingOver ? 'dragactive' : ''}`}
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                    >
                        <span className="todos_heading">
                            Active Tasks
                        </span>
                        
                        {todos.map((todo, index) => (
                            <SingleTodo
                                index={index}
                                todo={todo}
                                key={todo.id}
                                todos={todos}
                                setTodos={setTodos}
                            />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
            <Droppable droppableId="TodosRemove" type="TASK">
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`todos remove ${snapshot.isDraggingOver ? 'dragcomplete' : ''}`}
                    >
                        <span className="todos_heading">Completed Tasks</span>
                        {completedTodos.map((todo, index) => (
                            <SingleTodo
                                index={index}
                                todo={todo}
                                key={todo.id}
                                todos={completedTodos}
                                setTodos={setCompletedTodos}
                            />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    )
}


export default TodoList;