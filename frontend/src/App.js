import { useState } from 'react';
import { gql } from '@apollo/client';
import { useQuery, useMutation } from '@apollo/client/react';

const GET_TODOS = gql`
  query GetTodos {
    todos {
      id
      task
      completed
    }
  }
`;

const ADD_TODO = gql`
  mutation AddTodo($task: String!){
    addTodo(task: $task){
      id
      task
      completed
    }
  }
`;

const DELETE_TODO = gql`
  mutation DeleteTodo($id: ID!){
    deleteTodo(id: $id){
      id
      task
      completed
    }
  }
`;


function App() {
  const [taskInput, setTaskInput] = useState('');
  const { data, loading, error } = useQuery(GET_TODOS);
  const [addTodo] = useMutation(ADD_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });
  const [deleteTodo] = useMutation(DELETE_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const handleSubmit = () => {
    if(!taskInput.trim()) return;
    addTodo({variables:{task: taskInput}});
    setTaskInput('');
  }

  const handleDelete = (id) => {
    deleteTodo({variables:{id}});
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        placeholder="Enter a new task"
      />
      <button onClick={() => handleSubmit()}>Add Task</button>
      <ul>
        {data.todos.map((todo) => (
          <li key={todo.id}>
            {todo.task} - {todo.completed ? 'Completed' : 'Not Completed'}
            <button onClick={() => {handleDelete(todo.id)}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
