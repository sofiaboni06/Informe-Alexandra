import React, { useState, useEffect } from 'react'

function Usuario() {

  const API_URL = "https://hcodyjgsqsotpouxnzsd.supabase.co/rest/v1/usuarios"
  const API_KEY = "sb_publishable_VPAgRZkgSsb3gCQ1_vLT4w_F7Yyjtz6"

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [usuarios, setUsuarios] = useState([])
  const [hoverId, setHoverId] = useState(null)

  
  async function cargarUsuarios() {
    try {
      const res = await fetch(API_URL, {
        headers: {
          "apikey": API_KEY,
          "Authorization": `Bearer ${API_KEY}`
        }
      })

      const data = await res.json()
      setUsuarios(Array.isArray(data) ? data : [])

    } catch (error) {
      console.error(error)
      setUsuarios([])
    }
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  
  async function guardar() {
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "apikey": API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nombre: nombre,
          email: email,
          password: password
        })
      })

      
      setNombre('')
      setEmail('')
      setPassword('')

      cargarUsuarios()

    } catch (error) {
      console.error(error)
    }
  }

  
  async function eliminar(id) {
    try {
      await fetch(`${API_URL}?id=eq.${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "apikey": API_KEY
        }
      })

      cargarUsuarios()

    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="container text-center mt-5">

      <h1 className="mb-4">FORMULARIO USUARIOS</h1>

    
      <div className="d-flex justify-content-center gap-2 mb-4">

        <input 
          className="form-control w-auto"
          type="text"
          value={nombre}
          onChange={(e)=>setNombre(e.target.value)}
          placeholder="Escriba nombre"
        />

        <input 
          className="form-control w-auto"
          type="email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          placeholder="Escriba email"
        />

        <input 
          className="form-control w-auto"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          placeholder="Escriba contraseña"
        />

        <button className="btn btn-primary" onClick={guardar}>
          Guardar
        </button>
      </div>

      {/* TABLA */}
      <div className="d-flex justify-content-center">
        <table className="table table-striped table-hover w-75 text-center">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Password</th>
              <th>Opciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr 
                key={u.id}
                onMouseEnter={() => setHoverId(u.id)}
                onMouseLeave={() => setHoverId(null)}
              >
                <td>{u.nombre}</td>
                <td>{u.email}</td>
                <td>{u.password}</td>

                <td>
                  {hoverId === u.id && (
                    <>
                      <button className="btn btn-warning btn-sm me-2">
                        Editar
                      </button>

                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => eliminar(u.id)}
                      >
                        Eliminar
                      </button>
                    </>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Usuario