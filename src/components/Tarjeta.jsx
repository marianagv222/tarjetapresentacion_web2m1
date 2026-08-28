

const Tarjeta = () => {
  return (
    <section className="tarjeta">
            <div className="tarjeta__header">
                <img
                    className="tarjeta__foto"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL-hZhy8sxhS3jmIAnwxVAWYA8m7E17Fn3A1NzV6shZQ&s=10"
                    alt="Estudiante de desarrollo web"
                />
            </div>

            <div className="tarjeta__content">
                <p className="tarjeta__categoria">Desarrollo Web</p>
                <h2 className="tarjeta__nombre">Cindy Mariana Gil Velez</h2>
                <p className="tarjeta__titulo">Estudiante de desarrollo web</p>

                <p className="tarjeta__descripcion">
                    Soy estudiante de desarrollo web, me gusta aprender cosas nuevas y compartir mis conocimientos con los demás.
                  </p>
                <div className="tarjeta__info">
                    <span>React</span>
                    <span>JavaScript</span>
                    <span>HTML</span>
                    <span>CSS</span>
                </div>

                <button className="tarjeta__boton">Contactar</button>
            </div>
        </section>
  )
}

export default Tarjeta