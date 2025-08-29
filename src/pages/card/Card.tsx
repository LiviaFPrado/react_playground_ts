interface cardProps {
    titulo: string;
    texto: string;
    img: string;
}



function Card(props: cardProps) {
    return (
        <>
            <div className="flex justify-center">
                <h1>Card:</h1>
                <h2>{props.titulo}</h2>
                <p>{props.texto}</p>
                <img src={props.img} alt="" className="rounded-xl w-40" />

            </div>
        </>
    )
}

export default Card