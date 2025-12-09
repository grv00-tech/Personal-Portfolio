import { Card } from "@chakra-ui/react";
import Contacto from "./Contacto";
import Footer from "./Footer";
import Fetcher from "./Fetcher";
import Header from "./Header";
import Perfil from "./Perfil";
import TextSectionA from "./TextSectionA";
import { useState, useRef } from "react";
import Idiomas from "./Idiomas";
import Habilidades from "./Habilidades";
import HistorialLaboral from "./HistorialLaboral";
import Estudios from "./Estudios";
import IndiceProyecto from "./IndiceProyectos";

export default function Index() {
	// use state so updates cause re-render
	const [pagina, setPagina] = useState("home");

	// optional ref to keep a mutable copy if you need it elsewhere
	const paginaActual = useRef(pagina);

	function cambiarPagina(nuevaPagina) {
		paginaActual.current = nuevaPagina;
		setPagina(nuevaPagina); // trigger re-render
		console.log("Página actual cambiada a: " + nuevaPagina);
	}

	return (
		<div className="root">
			<Card.Root className="opacityA backdrop-invert backdrop-opacity-100">
				<Card.Header>
					<Perfil />
					<hr />
					<Header enviarPagina={cambiarPagina} />
					<hr />
				</Card.Header>
				<Card.Header className="paddingTop">
					<TextSectionA />
					<hr />
					{pagina === "home" ? (
						<>
							<Fetcher />
							<hr />
						</>
					) : null}
					{pagina === "experiencia" ? (
						<>
							<HistorialLaboral></HistorialLaboral>
							<hr></hr>
						</>
					) : null}
          {pagina === "formacion" ? (
						<>
							<Estudios></Estudios>
          <hr></hr>
						</>
					) : null}
          {pagina === "proyectos" ? (
						<>
							<IndiceProyecto></IndiceProyecto>
          <hr></hr>
						</>
					) : null}
					{pagina === "detalles" ? (
						<>
							<Idiomas />
							<hr />
							<Habilidades />
							<hr />
						</>
					) : null}
				</Card.Header>
				<Card.Footer className="paddingTop">
					<Contacto />
				</Card.Footer>
			</Card.Root>
			<Footer />
		</div>
	);
}
