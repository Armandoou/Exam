 import { useState } from "react"

function Estrella() {

  const stars= [1,2,3,4,5];
  const [raeting, setRaiting] = useState(0)
  
  const califica= (estrellas)=>{
    setRaiting(estrellas)
    
  }

  return (
    <>
      
        <div className="Estrella">
                {stars.map((stars,i)=>(
                        <estrella className = {stars<=raeting ? "activo" : "inactive"} key= {i}><a onClick={()=>califica(stars)}>{'\u2605'}</a></estrella>
                ))}

        </div>
    
      
    </>
  )
}




export default Estrella