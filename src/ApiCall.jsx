import axios from "axios";
const API = "http://localhost:8000/api/v1/todo"
export const getTodos = async()=>{
    const data = await axios.get(`${API}/getAll`);
    return data.data;
}

export const createTodo = async(text)=>{
    const res = await axios.post(`${API}/create`,{
        text,
        isactive:true,
    })
    return res.data.newtodo;
}

export const delalltodo = async()=>{
    const res = await axios.get(`${API}/deleteall`);
    return res.data;
}
export const toggletodo = async(id)=>{
    const res = await axios.post(`${API}/update/${id}`)
    return res.data;
}
