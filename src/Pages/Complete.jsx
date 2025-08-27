import React from 'react'
import Common from '../Components/Common'
import { useTodocontext } from '../Context/Todocontext'
import { useEffect ,useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addactive, addcomplete, mark } from '../Features/Todo/Todoslice'
import { getTodos, createTodo, delalltodo, toggletodo } from '../ApiCall'
import { useQuery, useMutation, QueryClient, useQueryClient } from '@tanstack/react-query'
const Complete = () => {
    const dispatch = useDispatch()
    const { data, isLoading } = useQuery({
        queryKey: ["todos"],
        queryFn: getTodos,
        // enabled:false,
    })
    let completee = [];
    let all = [];
    if (data) {
        all = data.todos;
        console.log(data);

        // dispatch(mark(all));
    }
    const [id, setid] = useState("")
    // console.log("allState", all)
    const queryclient = useQueryClient();
    
    const getcomplete = () => {
        return all.filter((val, ind) => {
            return val.isActive === false;
        })
    }
    if (!all) {
        activee = [];
        completee = [];
        all = []
    }
    else {
        completee = getcomplete()
    }
    return (
        <div>
            <Common />
            {completee.length === 0 && <p className='text-2xl font-medium text-gray-500 text-center mt-10'>No Items In Todo</p>}
            <div>
                {
                    completee.map((val, ind) => {
                        return (
                            <div key={ind}>
                                <div className='flex justify-between'>
                                    <div><p className='text-3xl text-green-400 font-medium'>{val.todoItem}</p></div>
                                    <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 cursor-pointer" >Completed </button>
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

export default Complete