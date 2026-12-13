import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { Hero } from "./components/sections/Hero"
import { Sobre } from "./components/sections/Sobre"
import { Servicos } from "./components/sections/Servicos"
import { TVIndoor } from "./components/sections/TVIndoor"
import { ProducaoAudiovisual } from "./components/sections/ProducaoAudiovisual"
import { Portfolio } from "./components/sections/Portfolio"
import { PorQueEscolher } from "./components/sections/PorQueEscolher"
import { Contato } from "./components/sections/Contato"
import { WhatsAppFloatingButton } from "./components/ui/WhatsAppFloatingButton"

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <TVIndoor />
        <ProducaoAudiovisual />
        <Portfolio />
        <PorQueEscolher />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  )
}

export default App
