import axios from "axios";
import { useEffect ,useState } from "react";

function useMyfunction (apiPath){
    let [apidata ,setApidata] =useState([]);
    useEffect(()=>{
        axios.get(apiPath)
        .then(res=>{
            setApidata(res.data.results)
        })
    },[])
    return apidata
}

export default useMyfunction;
