import { Card } from "@chakra-ui/react";
import Perfil from "./Perfil";
import Header from "./Header";
import Contacto from "./Contacto";
import Footer from "./Footer";
import Carrousel from "./Carrousel";
import IndiceProyecto from "./IndiceProyectos";
import TextSectionA from "./TextSectionA";

export default function Index() {
  return (
    <div className="root">
      <Card.Root className="opacityA backdrop-invert backdrop-opacity-100 border-hidden flex justify-center">
        <Card.Header>
          <Perfil></Perfil>
          <hr></hr>
          <Header></Header>
          <hr></hr>
        </Card.Header>
        <Card.Header className="paddingTop proyectos flex justify-center">
          <TextSectionA></TextSectionA>
          <hr></hr>
          <IndiceProyecto></IndiceProyecto>
          <hr></hr>
        </Card.Header>
        <Card.Footer className="paddingTop">
          <Contacto></Contacto>
        </Card.Footer>
      </Card.Root>
      <Footer></Footer>
    </div>
  );
}
