import { Link, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Single = () => {

    const { store } = useGlobalReducer();

    const { id } = useParams();

    const singleContact = store.contacts.find(contact => contact.id === parseInt(id));

    if (!singleContact) {
        return (
            <div className="container text-center mt-5">
                <h1 className="display-4">Contacto no encontrado</h1>
                <hr className="my-4" />
                <Link to="/">
                    <span className="btn btn-primary btn-lg" role="button">
                        Volver a contactos
                    </span>
                </Link>
            </div>
        );
    }

    return (
        <div className="container text-center mt-5">
            {/* Muestra el nombre completo del contacto, recuperado dinámicamente del store */}
            <h1 className="display-4">Contacto: {singleContact.full_name}</h1>
            <hr className="my-4" /> {/* Una línea horizontal para separación visual. */}

            {/* Muestra otros detalles del contacto */}
            <p><strong>Email:</strong> {singleContact.email}</p>
            <p><strong>Teléfono:</strong> {singleContact.phone}</p>
            <p><strong>Dirección:</strong> {singleContact.address}</p>

            {/* Un componente Link que actúa como una etiqueta de anclaje pero se usa para el enrutamiento
                del lado del cliente para evitar recargas de página. */}
            <Link to="/">
                <span className="btn btn-primary btn-lg" role="button">
                    Volver a contactos
                </span>
            </Link>
        </div>
    );
};