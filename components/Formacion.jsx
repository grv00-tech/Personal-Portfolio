import Header from "./Header";
import Perfil from "./Perfil";
import Estudios from "./Estudios";
import Contacto from "./Contacto";
import TextSectionA from "./TextSectionA";
import { Card } from "@chakra-ui/react";

function formacion() {
  return (
    <div className="root">
      <Card.Root className="opacityA backdrop-invert backdrop-opacity-100">
        <Card.Header>
          <Perfil></Perfil>
          <hr></hr>
          <Header></Header>
          <hr></hr>
        </Card.Header>
        <Card.Header className="paddingTop">
          <TextSectionA></TextSectionA>
          <hr></hr>
          <Estudios></Estudios>
          <hr></hr>
        </Card.Header>
        <Card.Body className="paddingTop">
          <Contacto></Contacto>
        </Card.Body>
      </Card.Root>
    </div>
  );
}

export default formacion;
