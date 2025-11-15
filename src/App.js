import { useState , useEffect } from "react";
import Form from './Form'
import List from './List'
import Table from "./Table";

function App() {
   const APP_URL ='https://jsonplaceholder.typicode.com/';
    const [reqType , setReqType] = useState('users');
    const [items , setitems] = useState([]);

    useEffect(() =>{
        const fetchitems = async () =>{
          try{
            const response =await fetch(`${APP_URL}${reqType}`);
            const data = await response.json();
            setitems(data);
          }
          catch(err){
             console.log(err);
          }
        }

        fetchitems()
    },[reqType])


  return (
    <div>
         <Form 
         reqType={reqType}
         setReqType ={setReqType}
         />
         <List items ={items}/>
    </div>
  );
}

export default App;
