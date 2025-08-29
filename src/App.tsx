import './App.css'
import Footer from './componentes/footer/Footer'
import Navbar from './componentes/navbar/Navbar'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Tarefa from './pages/tarefa/Tarefa'

function App() {

  return (
    <>
      <Navbar />
      <Home />
      <Footer />
    </>
  );
}

export default App
