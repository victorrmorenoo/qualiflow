import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import RegistrationModal from './components/RegistrationModal'

const contasDemo = [
  { email: 'gestor@qualiflow.test', senha: 'gestor123', perfil: 'Gestor' },
  { email: 'funcionario@qualiflow.test', senha: 'funcionario123', perfil: 'Funcionário' },
]

const chaveAcesso = 'qualiflow.contaDemo'

function recuperarConta() {
  try {
    const email = sessionStorage.getItem(chaveAcesso)
    return contasDemo.find(conta => conta.email === email) ?? null
  } catch {
    return null
  }
}

function App() {
  const [conta, setConta] = useState(recuperarConta)
  const [erroLogin, setErroLogin] = useState('')
  const [modalAberto, setModalAberto] = useState(false)

  function entrar(dados) {
    const email = dados.email.trim().toLowerCase()
    const encontrada = contasDemo.find(
      conta => conta.email === email && conta.senha === dados.senha
    )

    if (!encontrada) {
      setErroLogin('E-mail ou senha inválidos.')
      return
    }

    try {
      sessionStorage.setItem(chaveAcesso, encontrada.email)
    } catch {
      // O acesso continua nesta página quando o navegador bloqueia o armazenamento.
    }

    setErroLogin('')
    setConta(encontrada)
  }

  function sair() {
    try {
      sessionStorage.removeItem(chaveAcesso)
    } catch {
      // A conta também é removida do estado atual da interface.
    }

    setModalAberto(false)
    setConta(null)
    setErroLogin('')
  }

  if (conta) {
    return (
      <>
        <Dashboard
          perfil={conta.perfil}
          onSair={sair}
          onCadastrar={() => setModalAberto(true)}
        />
        <RegistrationModal
          isOpen={modalAberto && conta.perfil === 'Gestor'}
          onClose={() => setModalAberto(false)}
          onRegister={dados => {
            alert(`Cadastro de ${dados.nome} simulado com sucesso.`)
            setModalAberto(false)
          }}
        />
      </>
    )
  }

  return (
    <>
      {erroLogin && <p className="login-error" role="alert">{erroLogin}</p>}
      <Login onEntrar={entrar} />
    </>
  )
}

export default App
