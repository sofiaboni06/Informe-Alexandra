import React, { use } from 'react'
import { useState } from 'react'

function Usuario() {
  const[nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  async function guardar() {
    await fetch('https://hcodyjgsqsotpouxnzsd.supabase.co/rest/v1/usuarios', {
      method: "POST",
      headers: {
        "Authorization": "Bearer sb_publishable_VPAgRZkgSsb3gCQ1_vLT4w_F7Yyjtz6",
        "apikey": "sb_publishable_VPAgRZkgSsb3gCQ1_vLT4w_F7Yyjtz6",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ "nombre": nombre, "email": email, "password": password })
    })
  }

  return (
    <div>
      <h1>FORMULARIO USUARIOS</h1>
      <input type="text" onChange={(e)=>setNombre(e.target.value)} placeholder="Escriba nombre" />
      <input type="email" onChange={(e)=>setEmail(e.target.value)} placeholder="Escriba email" />
      <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Escriba contraseña" />
      <button onClick={guardar}>Guardar</button>


    </div>
  )
}

export default Usuario
