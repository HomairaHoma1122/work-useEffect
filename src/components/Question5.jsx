import { useEffect, useState } from "react";
import { renderToReadableStream } from "react-dom/server";

export default function Question5(){
    const [qimat, setQimat] = useState("");
    const [hesab, setHesab] = useState(0);
    useEffect(()=>{
       setHesab((p)=> qimat.length);
    },[qimat]);
    return (
        <div style={{backgroundColor: "pink", height: "200px", padding: "auto"}}>
           <input
           value={qimat}
           onChange={(h) => setQimat(h.target.value)}
           type="text" placeholder="Write someting" style={{boredr: "1px solid blue", outline: "0"}}/>
           <h1 style={{color: "blue"}}>
             You Entered {hesab} carachters
           </h1>
        </div>
    )
}