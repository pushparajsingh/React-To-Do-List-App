// Implement a simple to-do list app in React.
import React,{ useState, useEffect } from "react";
import "./App.css";


export default function App() {
    const [todoList, setTodoList] = useState([]);
    const [search, setSearch] = useState("");
    const [pageSelect, setPageSelect] = useState(0);
    const [editData, setEditData] = useState({ title:"", id:"" });
    const [selectSortOption, setSelectOption] = useState();

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts").then((respose)=>{
            return respose.json();
        }).then((result)=>{
            setTodoList(result);
        }).catch((error)=>{
            console.log("error", error);
        });
    },[]);
    
    const handleInputChange = (event) =>{
        setSearch(event.target.value);
    }

    const handleDeleteItem = (id) =>{
        const data = [...todoList];
        const newData = data.filter(i => i.id != id);
        setTodoList(newData);
    }

    const handleEditItem=(title, id)=>{
        setEditData({ title, id });
    }
    
    const handleEditChange = (e) =>{
        setEditData({ ...editData, title: e.target.value });
    }

    const handleSelectOption = (e) =>{
        setSelectOption(e.target.value);
    }

    const saveEditData = () =>{
        const saveData = todoList.map((item)=>{
            if(item.id == editData.id){
                return { ...item, title:editData.title }
            } else {
                return item;
            }
        });
        setTodoList(saveData);
        setEditData({ title:"", id:"" });
    }

    const searchData = todoList.filter(item=> item.title.includes(search));
    const sortData = searchData.sort((a , b)=>{
        return selectSortOption == "Acc"? a.title.localeCompare(b.title) : selectSortOption == "Dec"?b.title.localeCompare(a.title):""
    });
    const start = pageSelect * 5;
    const end = start + 5;
    const tableData = sortData.slice(start, end);
    const totalPages = Math.ceil(sortData.length/5)
    
  return <>
      <h1>Todo List</h1>
      <input type="search"
       placeholder="Search Here"
       value={search} 
       onChange={handleInputChange}
        /> &nbsp; 
      <select value={selectSortOption} onChange={handleSelectOption}>
         <option> sort </option>
          <option value="Acc">Acc</option>
          <option value="Dec">Dec</option>
      </select>
      &nbsp;
       { editData.id && <> <input type="text"
       placeholder="Edit here"
       value={editData.title} 
       onChange={handleEditChange}
        />&nbsp;
      <button onClick={saveEditData}> save </button></> }
      <br/>
      <br/>
      <table>
      <thead> 
          <tr>
          <td>Id</td>
          <td>Title</td>
          <td>Action</td>
          </tr>
  </thead>
  <tbody>
     {tableData.map((item)=> <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.title.slice(0,40)}</td>
      <td>
          <button onClick={()=>{ handleEditItem(item.title, item.id) }}> Edit</button>&nbsp;
          <button onClick={()=>{handleDeleteItem(item.id)}}> Delete </button>
      </td>
      </tr>)}
      
  </tbody>
  </table>
      <h4> Pagination </h4>
      {Array.from(({length:totalPages}),((_,i)=>{
         return (<span onClick={() => setPageSelect(i)} style={{cursor:"pointer", padding:"0px 5px", color:pageSelect == i ? "red" : ""}}>{ i + 1 } </span>)
      }))}
  </>
}
