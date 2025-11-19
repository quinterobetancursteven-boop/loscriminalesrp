import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_KEY)

const useAuth = () => {
  const [role, setRole] = useState(null)
  const [user, setUser] = useState('anon')

  const login = async (r, nombreUsuario='anon') => {
    setRole(r)
    setUser(nombreUsuario)
  }
  const logout = () => { setRole(null); setUser('anon') }
  return { role, user, login, logout }
}

const Login = ({ onLogin }) => {
  const [inputRole, setInputRole] = useState('')
  const [username, setUsername] = useState('')

  return (
    <div className="center">
      <div className="card">
        <h1>Panel de Inicio de Sesión</h1>
        <input placeholder="Nombre de usuario (para logs)" value={username} onChange={e=>setUsername(e.target.value)} />
        <select value={inputRole} onChange={e=>setInputRole(e.target.value)}>
          <option value="">Seleccione un panel</option>
          <option value="policia">Policía</option>
          <option value="bandas">Bandas y Mafias</option>
          <option value="mecanicos">Mecánicos</option>
          <option value="medicos">Médicos</option>
          <option value="ejercito">Ejército</option>
          <option value="bomberos">Bomberos</option>
          <option value="admin">Administrador</option>
        </select>
        <button onClick={()=> inputRole && onLogin(inputRole, username || 'anon')}>Entrar</button>
      </div>
    </div>
  )
}

const PanelWrapper = ({ title, children }) => (
  <div className="container">
    <header>
      <h1>{title}</h1>
    </header>
    <main>{children}</main>
  </div>
)

// Util: registrar log via RPC 'registrar_log' (la función SQL debe existir)
async function registrarLog(usuario, rol, accion, tabla, datos){
  try{
    await supabase.rpc('registrar_log', {
      p_usuario: usuario,
      p_rol: rol,
      p_accion: accion,
      p_tabla: tabla,
      p_datos: datos ? datos : {}
    })
  }catch(e){
    console.error('Error al registrar log', e)
  }
}

// Panels
const PoliciaPanel = ({ auth }) => {
  const [multa, setMulta] = useState('')
  const [arresto, setArresto] = useState('')
  const [conf, setConf] = useState('')

  const guardar = async () => {
    const { error } = await supabase.from('policia_registros').insert([{ multa, arresto, confiscamiento: conf, creado_por: auth.user }])
    if(!error){
      await registrarLog(auth.user, auth.role, 'INSERT', 'policia_registros', { multa, arresto, confiscamiento: conf })
      setMulta(''); setArresto(''); setConf('')
      alert('Registrado correctamente')
    }else alert('Error: '+error.message)
  }

  return (
    <PanelWrapper title="Panel de Policía">
      <div className="form">
        <input placeholder="Registrar multa" value={multa} onChange={e=>setMulta(e.target.value)} />
        <input placeholder="Registrar arresto" value={arresto} onChange={e=>setArresto(e.target.value)} />
        <input placeholder="Confiscamiento" value={conf} onChange={e=>setConf(e.target.value)} />
        <button onClick={guardar}>Guardar</button>
      </div>
    </PanelWrapper>
  )
}

const BandasPanel = ({ auth }) => {
  const [nombre, setNombre] = useState('')
  const guardar = async () => {
    const { error } = await supabase.from('bandas').insert([{ nombre, creado_por: auth.user }])
    if(!error){
      await registrarLog(auth.user, auth.role, 'INSERT', 'bandas', { nombre })
      setNombre('')
      alert('Banda creada')
    }else alert('Error: '+error.message)
  }
  return (
    <PanelWrapper title="Panel de Bandas y Mafias">
      <div className="form">
        <input placeholder="Crear banda o mafia" value={nombre} onChange={e=>setNombre(e.target.value)} />
        <button onClick={guardar}>Guardar</button>
      </div>
    </PanelWrapper>
  )
}

const MecanicosPanel = ({ auth }) => {
  const [trabajo, setTrabajo] = useState('')
  const guardar = async () => {
    const { error } = await supabase.from('mecanicos').insert([{ trabajo, creado_por: auth.user }])
    if(!error){
      await registrarLog(auth.user, auth.role, 'INSERT', 'mecanicos', { trabajo })
      setTrabajo('')
      alert('Trabajo registrado')
    }else alert('Error: '+error.message)
  }
  return (
    <PanelWrapper title="Panel de Mecánicos">
      <div className="form">
        <input placeholder="Trabajo realizado" value={trabajo} onChange={e=>setTrabajo(e.target.value)} />
        <button onClick={guardar}>Guardar</button>
      </div>
    </PanelWrapper>
  )
}

const MedicosPanel = ({ auth }) => {
  const [atencion, setAtencion] = useState('')
  const guardar = async () => {
    const { error } = await supabase.from('medicos').insert([{ atencion, creado_por: auth.user }])
    if(!error){
      await registrarLog(auth.user, auth.role, 'INSERT', 'medicos', { atencion })
      setAtencion('')
      alert('Atención registrada')
    }else alert('Error: '+error.message)
  }
  return (
    <PanelWrapper title="Panel de Médicos">
      <div className="form">
        <input placeholder="Atención médica" value={atencion} onChange={e=>setAtencion(e.target.value)} />
        <button onClick={guardar}>Guardar</button>
      </div>
    </PanelWrapper>
  )
}

const EjercitoPanel = ({ auth }) => {
  const [operacion, setOperacion] = useState('')
  const guardar = async () => {
    const { error } = await supabase.from('ejercito').insert([{ operacion, creado_por: auth.user }])
    if(!error){
      await registrarLog(auth.user, auth.role, 'INSERT', 'ejercito', { operacion })
      setOperacion('')
      alert('Operación registrada')
    }else alert('Error: '+error.message)
  }
  return (
    <PanelWrapper title="Panel del Ejército">
      <div className="form">
        <input placeholder="Operación registrada" value={operacion} onChange={e=>setOperacion(e.target.value)} />
        <button onClick={guardar}>Guardar</button>
      </div>
    </PanelWrapper>
  )
}

const BomberosPanel = ({ auth }) => {
  const [incendio, setIncendio] = useState('')
  const guardar = async () => {
    const { error } = await supabase.from('bomberos').insert([{ incendio, creado_por: auth.user }])
    if(!error){
      await registrarLog(auth.user, auth.role, 'INSERT', 'bomberos', { incendio })
      setIncendio('')
      alert('Incendio registrado')
    }else alert('Error: '+error.message)
  }
  return (
    <PanelWrapper title="Panel de Bomberos">
      <div className="form">
        <input placeholder="Incendio atendido" value={incendio} onChange={e=>setIncendio(e.target.value)} />
        <button onClick={guardar}>Guardar</button>
      </div>
    </PanelWrapper>
  )
}

const AdminPanel = ({ auth }) => {
  const [registros, setRegistros] = useState(null)
  const cargar = async () => {
    const { data } = await supabase.from('auditoria').select('*').order('fecha', { ascending: false }).limit(500)
    setRegistros(data)
    await registrarLog(auth.user, auth.role, 'SELECT', 'auditoria', { accion: 'leer_logs_admin' })
  }
  return (
    <PanelWrapper title="Panel de Administradores">
      <div className="form">
        <button onClick={cargar}>Cargar Registros (últimos 500)</button>
        <div className="logbox">{registros ? <pre>{JSON.stringify(registros, null, 2)}</pre> : <p>No hay registros cargados</p>}</div>
      </div>
    </PanelWrapper>
  )
}

export default function App(){
  const auth = useAuth()
  return (
    <Router>
      {!auth.role ? <Login onLogin={auth.login} /> : (
        <>
          <nav className="topbar">
            <Link to="/">Inicio</Link>
            <span>Usuario: {auth.user} — Rol: {auth.role}</span>
            <button onClick={auth.logout}>Salir</button>
          </nav>
          <Routes>
            <Route path="/" element={<Navigate to={`/${auth.role}`} />} />
            <Route path="/policia" element={<PoliciaPanel auth={auth} />} />
            <Route path="/bandas" element={<BandasPanel auth={auth} />} />
            <Route path="/mecanicos" element={<MecanicosPanel auth={auth} />} />
            <Route path="/medicos" element={<MedicosPanel auth={auth} />} />
            <Route path="/ejercito" element={<EjercitoPanel auth={auth} />} />
            <Route path="/bomberos" element={<BomberosPanel auth={auth} />} />
            <Route path="/admin" element={<AdminPanel auth={auth} />} />
          </Routes>
        </>
      )}
    </Router>
  )
}
