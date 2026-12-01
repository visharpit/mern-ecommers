"use client"
import { useEffect, useState } from "react";


export default function App() {
  const [todos, setTodos]= useState([]);
  const [newText, setNewText] = useState('');
  const [editedData, setEditedData] = useState({id:'', name:''});

  async function fetchTodos(){
    const res = await fetch("http://localhost:5000/api/items");
    const data = await res.json();
    setTodos(data);
  }

  useEffect(()=>{
    fetchTodos()
  }, [])

  async function handleAdd(){
     if(!newText) return;
     if(editedData.id){
      await fetch(`http://localhost:5000/api/items/${editedData.id}`, {
      method: "PUT",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({id: editedData.id, name: newText})
    }) 
      
    }else{
     await fetch("http://localhost:5000/api/items",{
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({name:newText})
    })
  }
  setNewText("");
  setEditedData({id: '', name: ''})
  fetchTodos()
}

  function handleUpdate(id, updatedText){
    setEditedData({id, name: updatedText})
    setNewText(updatedText)
  }

  async function handleDelete(id) {
    await fetch(`http://localhost:5000/api/items/${id}`, {
      method: "DELETE",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({id})
    })
    fetchTodos()
  }


  return (
    <div>
      <input type="text" onChange={(e)=>setNewText(e.target.value)} value={newText}></input>
      <button onClick={handleAdd}>Submit</button>
      <ul>
        {todos?.map((data)=>(
          <li key={data.id}>
           {data.name}
           <button onClick={()=>handleUpdate(data.id, data.name)}>Edit</button>
           <button onClick={()=>handleDelete(data.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
