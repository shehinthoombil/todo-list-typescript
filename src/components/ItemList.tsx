import { Items, ReactSetState } from "../types/utils"
import Button from "./Button"

type ItemList = {
    items: Items[];
    setItems: ReactSetState<Items[]>
}

const ItemList = ({ items, setItems }: ItemList) => {

    const handleDelete = (id: string) => {
        setItems((prev) => prev.filter((data) => data.id !== id))
    }

    return items.map((data) => (
        <div
            key={data.id}
            className='flex justify-between items-center border border-slate-600 pl-2 mb-2 mr-1 py-2'>
            <p>{data.title}</p>
            <Button onClick={() => handleDelete(data.id)} className='bg-white rounded-sm'>
                Delete
            </Button>

        </div>
    ))
}


export default ItemList
