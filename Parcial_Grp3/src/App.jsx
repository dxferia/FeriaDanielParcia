import { useState } from 'react'
import CatalogoTalleres from './Components/CatalogoTalleres/CatalogoTalleres'
import FichaInscripcion from './Components/FichaInscripcion/FichaInscripcion'
import './App.css'

const App = () => {
  const [tallerSeleccionado, setTallerSeleccionado] = useState(null)

  return (
    <main className="bienestar" lang="es">
      <header>
        <h1>Bienestar universitario</h1>
      </header>

      {tallerSeleccionado ? (
        <FichaInscripcion
          taller={tallerSeleccionado}
          onVolver={() => setTallerSeleccionado(null)}
        />
      ) : (
        <CatalogoTalleres onSeleccionar={setTallerSeleccionado} />
      )}
    </main>
  )
}

export default App