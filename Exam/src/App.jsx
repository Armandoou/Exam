import Rate from "./components/rate"
import Galeria from "./Fotos/galeria"
import Leyenda from "./Fotos/leyenda"
import Titulo from "./Fotos/titulo"



function App() {
 

  return (
    <>
      <div className="principal">
        <Titulo />
        <Galeria/>
        <Leyenda/>
      </div>
      
    </>
  )
}

export default App
