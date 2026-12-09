import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../Firebase/config'
import './CatalogoTalleres.css'

export default function CatalogoTalleres({ onSeleccionar }) {
  const [talleres, setTalleres] = useState([])
  const [estado, setEstado] = useState('cargando')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let activo = true
    async function consultar() {
      try {
        const resultado = await getDocs(collection(db, 'talleres'))
        if (!activo) return
        const disponibles = resultado.docs.map(documento => {
          const { nombre, actividad, instructor, horario } = documento.data()
          return {
            id: documento.id,
            nombre: nombre || actividad || 'Taller sin nombre',
            instructor: instructor || 'Por confirmar',
            horario: horario || 'Por confirmar',
          }
        })
        setTalleres(disponibles)
        setEstado('listo')
      } catch {
        if (activo) setEstado('error')
      }
    }
    consultar()
    return () => { activo = false }
  }, [intento])

  return (
    <section aria-labelledby="titulo-catalogo">
      <h2 id="titulo-catalogo">Catálogo de talleres</h2>
      {estado === 'cargando' && <p role="status">Cargando talleres…</p>}
      {estado === 'error' && <>
        <p role="alert">No se pudieron consultar los talleres.</p>
        <button onClick={() => { setEstado('cargando'); setIntento(intento + 1) }}>Reintentar</button>
      </>}
      {estado === 'listo' && (talleres.length === 0
        ? <p>Todavía no hay talleres disponibles.</p>
        : <ul className="catalogo-lista">
          {talleres.map(taller => (
            <li key={taller.id}>
              <h3>{taller.nombre}</h3>
              <p><strong>Instructor:</strong> {taller.instructor}</p>
              <p><strong>Horario:</strong> {taller.horario}</p>
              <button aria-label={`Seleccionar taller: ${taller.nombre}`} onClick={() => onSeleccionar(taller)}>
                Seleccionar taller
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
