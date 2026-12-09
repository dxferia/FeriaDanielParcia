import { useRef, useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../../Firebase/config'
import './FichaIncripcion.css'

export default function FichaInscripcion({ taller, onVolver }) {
  const [estado, setEstado] = useState('inicial')
  const [error, setError] = useState('')
  const enviando = useRef(false)

  async function inscribir(evento) {
    evento.preventDefault()
    if (enviando.current) return
    const datos = new FormData(evento.currentTarget)
    const nombreEstudiante = datos.get('nombreEstudiante').trim()
    const carrera = datos.get('carrera').trim()
    const telefono = datos.get('telefono').trim()
    if (!nombreEstudiante || !carrera || !telefono) {
      setError('Completa los tres campos antes de enviar.')
      return
    }
    enviando.current = true
    setEstado('enviando')
    setError('')
    try {
      await addDoc(collection(db, 'inscripcionesTalleres'), {
        tallerId: taller.id,
        nombreTaller: taller.nombre,
        nombreEstudiante,
        carrera,
        telefono,
        fechaInscripcion: serverTimestamp(),
      })
      setEstado('exito')
    } catch {
      enviando.current = false
      setEstado('inicial')
      setError('No se pudo guardar la inscripción. Revisa tu conexión e intenta de nuevo.')
    }
  }

  return (
    <section className="ficha" aria-labelledby="titulo-ficha">
      <button type="button" className="ficha-volver" disabled={estado === 'enviando'} onClick={onVolver}>
        ← Volver al catálogo
      </button>
      <h2 id="titulo-ficha">Inscripción a {taller.nombre}</h2>
      <dl>
        <dt>Instructor</dt><dd>{taller.instructor}</dd>
        <dt>Horario</dt><dd>{taller.horario}</dd>
      </dl>
      {estado === 'exito'
        ? <p className="ficha-exito" role="status">Tu inscripción a {taller.nombre} se guardó con éxito.</p>
        : <form onSubmit={inscribir}>
          <fieldset disabled={estado === 'enviando'}>
            <legend>Datos del estudiante</legend>
            <label>Nombre del estudiante<input name="nombreEstudiante" autoComplete="name" required /></label>
            <label>Carrera<input name="carrera" required /></label>
            <label>Teléfono<input name="telefono" type="tel" autoComplete="tel" required /></label>
            {error && <p role="alert">{error}</p>}
            <button type="submit">{estado === 'enviando' ? 'Guardando…' : 'Confirmar inscripción'}</button>
          </fieldset>
        </form>}
    </section>
  )
}
