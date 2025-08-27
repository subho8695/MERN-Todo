import React, { useEffect } from 'react'
import Common from '../Components/Common'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addactive, addcomplete, mark } from '../Features/Todo/Todoslice'
import { getTodos, createTodo, delalltodo, toggletodo } from '../ApiCall'
import { useQuery, useMutation, QueryClient, useQueryClient } from '@tanstack/react-query'
const All = () => {

    // Redux

    const dispatch = useDispatch()
    // let activee = [];
    // let completee = [];
    let all = [];
    const [text, settext] = useState("")
    const [id, setid] = useState("")
    // console.log(typeof(all));
    // console.log("allState", all)

    const { data, isLoading } = useQuery({
        queryKey: ["todos"],
        queryFn: getTodos,
        // enabled:false,
    })
    const queryclient = useQueryClient();
    const todomutation = useMutation({
        mutationFn: () => {
            return createTodo(text)
        },
        onSuccess: () => {
            queryclient.invalidateQueries(["todos"])
            settext("");
        },
    })

    const delmutation = useMutation({
        mutationFn: delalltodo,
        onSuccess: () => {
            queryclient.invalidateQueries(["todos"]);
        }
    })
    const toglemutation = useMutation({
        mutationFn: () => {
            return toggletodo(id);
        },
        onSuccess: () => {
            queryclient.invalidateQueries(["todos"]);
        }
    })
    // const { active, setactive, complete, setcomplete } = useTodocontext()
    // if (!isLoading) {
    //     console.log("Data is here ->", data.todos);
    //     all = data.todos;
    // }
    // else{
    //     // alert("Loading....")
    // }
    if (data) {
        all = data.todos;
        // dispatch(mark(all));
    }
    // const getactive = () => {
    //     return all.filter((val, ind) => {
    //         return val.isActive === true
    //     })
    // }
    // const getcomplete = () => {
    //     return all.filter((val, ind) => {
    //         return val.isActive === false;
    //     })
    // }

    if (!all) {
        // activee = [];
        // completee = [];
        all = []
    }
    else {
        // activee = getactive();
        // completee = getcomplete()
        // dispatch(mark(all));
    }
    // activee = [];
    //     completee = [];


    const handleclick = async (idx) => {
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
    const additem = async () => {
        // const now = structuredClone(activee);
        // if (text.length > 0) now.push(text);
        // const nowall = structuredClone(all);
        // nowall.push({
        //     item: text,
        //     ismark: false,
        // })
        // // setactive(now);
        // dispatch(addactive(now));
        // dispatch(mark(nowall));

        // const res = await createTodo(text);
        // console.log(res);
        todomutation.mutate();

        // let x1 = JSON.stringify(now);
        // let x2 = JSON.stringify(nowall);
        // localStorage.setItem("activee", x1);
        // localStorage.setItem("allitem", x2);

    }

    useEffect(() => {
        // const nowact = localStorage.getItem("activee");
        // const nowcomp = localStorage.getItem("completee");
        // const getalltodo = async () => {
        //     const res = await getTodos()
        //     console.log(res);
        // }
        // getalltodo()
        // const nowall = localStorage.getItem("allitem");
        // // const x1 = nowact ? JSON.parse(nowact) : [];
        // // const x2 = nowcomp ? JSON.parse(nowcomp) : [];
        // const x3 = nowall ? JSON.parse(nowall) : [];
        // // dispatch(addactive(x1));
        // // dispatch(addcomplete(x2));
        // dispatch(mark(x3));
        // setactive(x1);
        // setcomplete(x2);
        dispatch(mark(all));
    }, [data]);

    // console.log(completee);
    // console.log(activee);

    const delall = async () => {
        // localStorage.clear();
        // setactive([]);
        // setcomplete([]);
        // dispatch(addactive([]));
        // dispatch(addcomplete([]));
        // delalltodo();
        // dispatch(mark([]));
        delmutation.mutate()
    }
    const handlechange = (e) => {
        settext(e.target.value);
    }
    return (
        <div>
            <Common />
            <div className='flex gap-10 mt-7'>
                <input type="text" placeholder='Write Your Todo' className="border-black w-full border-2 p-2 rounded-md bg-[#ebfffc] text-[#626262] shadow-2xl" onChange={handlechange} value={text} />
                <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 cursor-pointer shadow-2xl" onClick={additem}>Add</button>
            </div>

            <div>

                {/* {
                    activee.length > 0 && activee.map((val, ind) => {
                        return (
                            <div key={ind}>
                                <div className='flex justify-between mt-8'>
                                    <div><p className={`text-3xl font-medium text-red-400`}>{val.todoItem}</p></div>
                                    <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 cursor-pointer shadow-2xl" onClick={() => handleclick(val._id)}>To Complete</button>
                                </div>

                                <hr className="border-t border-gray-400 my-3" />
                            </div>
                        )
                    })
                }

                {
                    completee.length > 0 && completee.map((val, ind) => {
                        return (
                            <div key={ind}>
                                <div className='flex justify-between mt-5'>
                                    <div><p className='text-3xl text-green-400 font-medium'>{val.todoItem}</p></div>
                                    <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 shadow-2xl cursor-pointer" >Completed </button>
                                </div>

                                <hr className="border-t border-gray-400 my-3" />
                            </div>
                        )
                    })
                } */}

                {
                    all.length > 0 && all.map((val, ind) => {
                        return (
                            <div key={ind}>
                                <div className='flex justify-between mt-8'>
                                    <div><p className={val.isActive ? 'text-3xl font-medium text-red-400' : 'text-3xl text-green-400 font-medium'}>{val.todoItem}</p></div>
                                    <button className={`text-white px-4 py-2 rounded-md cursor-pointer shadow-2xl ${val.isActive ? "hover:bg-red-600 bg-red-500" :"hover:bg-green-600 bg-green-500"}`} onClick={val.isActive ? () => handleclick(val._id):()=>{}}>{val.isActive ? `To Complete` : `Completed`}</button>
                                </div>

                                <hr className="border-t border-gray-400 my-3" />
                            </div>
                        )
                    })
                }


            </div>

            {

                all.length > 0 && <div className='flex justify-center mt-10'>
                    <button className='bg-red-500 text-white px-4 shadow-2xl py-2 rounded-md hover:bg-red-600 cursor-pointer' onClick={delall}>Delete All</button>
                </div>
            }
        </div>
    )
}

export default All