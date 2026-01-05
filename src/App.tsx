import { useState } from 'react'
import './App.css'
import ImageHeader from './components/ImageHeader'
import Input from './components/Input';
import Button from './components/Button';
import { type Items } from './types/utils';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState<Items[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setItems((prev) => [...prev, { title: inputValue, id: Date.now().toString() }]);
    setInputValue("");
  }


  return (
    <div className='h-[100vh] bg-blue-200 flex flex-col justify-center items-center'>
      <h1 className='text-3xl'>Welcome</h1>
      <ImageHeader />

      <div className="w-[350px]" >
        <form className='mb-5 bg-gray-400' onSubmit={handleSubmit}>
          <Input type="text" inputValue={inputValue} setInputValue={setInputValue} />
          <Button className='bg-gray-700 w-full p-2'>Add</Button>
        </form>
        <div className='h-52 overflow-y-auto bg-blue-300'>
          <ItemList items={items} setItems={setItems} />
        </div>
      </div>
    </div>
  )
}

export default App
