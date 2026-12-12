import Navbar from "@/app/components/navbar"
import PageLoader from "@/app/components/PageLoader"
import FloatingWhatsApp from "@/app/components/FloatingWhatsApp"
import Home from "@/app/pages/home"
import About from "@/app/pages/about"
import Portfolio from "@/app/pages/portfolio"
import Service from "@/app/pages/service"
import Workflow from "@/app/pages/workflow"
import Contact from "@/app/pages/contact"

export default function Index() {
  return (
    <main className="min-h-screen bg-[#1e1c4c] overflow-x-clip">
      <PageLoader/>
      <Navbar/>
      <Home/>
      <About/>
      <Portfolio/>
      <Service/>
      <Workflow/>
      <Contact/>
      <FloatingWhatsApp/>
    </main>
  )
}
