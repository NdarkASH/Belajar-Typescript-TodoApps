import React, { useEffect, useState } from 'react'
import { Todo } from '../model/model';
import { Draggable } from 'react-beautiful-dnd';
import { AiFillEdit, AiFillDelete } from 'react-icons/ai';
import { MdDone } from 'react-icons/md';
import Modal from 'react-modal';

const SingleTodo: React.FC<{
    index: number;
    todo: Todo;
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}> = ({ index, todo, todos, setTodos }) => {
    const [edit, setEdit] = React.useState<boolean>(false);
    const [editTodo, setEditTodo] = React.useState<string>(todo.todo);
    const [modalIsOpen, setModalIsOpen] = React.useState<boolean>(false);

    const inputRef = React.useRef<HTMLInputElement>(null);
    useEffect(() => {
        inputRef.current?.focus();
    }, [edit]);

    const handleEdit = (e: React.FormEvent, id: number) => {
        e.preventDefault();
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, todo: editTodo } : todo
            )
        );
        setEdit(false);
    };
    const handleDelete = (id: number) => {
        setModalIsOpen(true);
    };

    const confirmDelete = () => {
        setTodos(todos.filter((t) => t.id !== todo.id));
        setModalIsOpen(false);
    };
    const handleDone = (id: number) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
            )
        );
    }

    return (
        <>
            <Draggable draggableId={todo.id.toString()} index={index}>
                {(provided, snapshot) => (
                    <form onSubmit={(e) => handleEdit(e, todo.id)}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`todos_single ${snapshot.isDragging ? 'drag' : ''}`}
                        ref={provided.innerRef}
                        >
                        {edit ? (
                            <input
                                ref={inputRef}
                                value={editTodo}
                                onChange={(e) => setEditTodo(e.target.value)}
                                className='todos_single_text'
                            />
                        ) : todo.isDone ? (
                            <s className='todos_single_text'>{todo.todo}</s>
                        ) : (
                            <span className='todos_single_text'>{todo.todo}</span>
                        )}
                        <div>
                            <span className='icon' onClick={() => {
                                if (!edit && !todo.isDone) {
                                    setEdit(!edit);
                                }
                            }}>
                                {AiFillEdit({ size: 25 })}
                            </span>
                            <span className='icon' onClick={() => handleDelete(todo.id)}>
                                {AiFillDelete({ size: 25 })}
                            </span>
                            <span className='icon' onClick={() => handleDone(todo.id)}>
                                {MdDone({ size: 25 })}
                            </span>
                        </div>
                    </form>
                )}
            </Draggable>
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={() => setModalIsOpen(false)}
                className="modal-content"
                overlayClassName="modal-overlay"
                contentLabel="Delete Confirmation"
            >
                <h2 className="modal-title">Delete Task</h2>
                <p className="modal-text">Are you sure you want to delete this task?</p>
                <div className="modal-buttons">
                    <button
                        onClick={() => setModalIsOpen(false)}
                        className="modal-button modal-button-cancel"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmDelete}
                        className="modal-button modal-button-delete"
                    >
                        Delete
                    </button>
                </div>
            </Modal>
        </>
    );
};

export default SingleTodo;