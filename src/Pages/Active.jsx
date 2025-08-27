import React from 'react'
import Common from '../Components/Common'
import { useEffect } from 'react'
import { useTodocontext } from '../Context/Todocontext'
import { useDispatch, useSelector } from 'react-redux'
import { addactive, addcomplete, mark } from '../Features/Todo/Todoslice'
import { getTodos, createTodo, delalltodo, toggletodo } from '../ApiCall'
import { useQuery, useMutation, QueryClient, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
const Active = () => {
    const dispatch = useDispatch()
    const { data, isLoading } = useQuery({
        queryKey: ["todos"],
        queryFn: getTodos,
        // enabled:false,
    })
    let activee = [];
    let completee = [];
    let all = [];
    if(data){
        all = data.todos;
        console.log(data);
        
        // dispatch(mark(all));
    }
    const [id, setid] = useState("")
    // console.log("allState", all)
    const queryclient = useQueryClient();
    const getactive = () => {
        return all.filter((val, ind) => {
            return val.isActive === true
        })
    }
    
    if (!all) {
        activee = [];
        completee = [];
        all = []
    }
    else {
        activee = getactive();
    }
    const toglemutation = useMutation({
        mutationFn: () => {
            return toggletodo(id);
        },
        onSuccess: () => {
            queryclient.invalidateQueries(["todos"]);
        }
    })
    // const { active, setactive, complete, setcomplete } = useTodocontext()
    const handleclick = (idx) => {
        // const now = activee[idx];
        // const nowarr = activee.filter((val, ind) => {
        //     return ind != idx;
        // })
        // // setactive(nowarr);
        // const newcomp = structuredClone(completee);
        // newcomp.push(now);
        // // setcomplete(newcomp);
        // dispatch(addactive(nowarr));
        // dispatch(addcomplete(newcomp));
        // let x1 = JSON.stringify(newcomp);
        // let x2 = JSON.stringify(nowarr);
        // localStorage.setItem("completee", x1)
        // localStorage.setItem("activee", x2);
        // const nowtext = activee[idx];
        // console.log(nowtext.item);

        // const prev = structuredClone(all);
        // const ind = prev.findIndex((val, idxx) => {
        //     if (val.item === nowtext.item) {
        //         idx = idxx;
        //     }
        //     return val.item == nowtext;
        // })
        // prev[idx].ismark = true;

        // dispatch(mark(prev));
        // let x3 = JSON.stringify(prev);
        // localStorage.setItem("allitem", x3);
        setid(idx);
        toglemutation.mutate();
    }
    useEffect(() => {
        // const nowall = localStorage.getItem("allitem");
        // const x3 = nowall ? JSON.parse(nowall) : [];
        // dispatch(mark(x3));
    }, [data]);
    return (
        <div>
            <Common />
            {activee.length === 0 && <p className='text-2xl font-medium text-gray-500 text-center mt-10'>No Items In Active</p>}

            <div>
                {
                    activee.map((val, ind) => {
                        return (
                            <div key={ind}>
                                <div className='flex justify-between'>
                                    <div><p className='text-3xl text-red-400 font-medium'>{val.todoItem}</p></div>
                                    <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 cursor-pointer" onClick={() => handleclick(val._id)}>To Complete</button>
                                </div>

                                <hr className="border-t border-gray-400 my-3" />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Active