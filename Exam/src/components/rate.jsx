import Estrella from './Estrella';



function Rate({avisaCambio,index}) {
  
  const Calif= (star)=>{
    avisaCambio(index,star)
  }

    
    return (
        <>
        <div className="card">
            < div className="star">
                  <Estrella/>
            </div>
        </div>
        </>
    )
}


export default Rate