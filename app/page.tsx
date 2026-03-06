import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Categorias from "@/components/sections/Categorias";
import Destaques from "@/components/sections/Destaques";
import Vantagens from "@/components/sections/Vantagens";
import Praticidade from "@/components/sections/Praticidade";
import Qualidade from "@/components/sections/Qualidade";
import Servicos from "@/components/sections/Servicos";
import ContatoForm from "@/components/sections/ContatoForm";
import Depoimentos from "@/components/sections/Depoimentos";
import CustomCursor from "@/components/ui/CustomCursor";
import SectionNavigator from "@/components/ui/SectionNavigator";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categorias />
        <Destaques />
        <Vantagens />
        <Praticidade />
        <Qualidade />
        <Servicos />
        <ContatoForm />
        <Depoimentos />
      </main>
      <Footer />
      <CustomCursor />
      <SectionNavigator />
    </>
  );
}
