import Card from "../card/Card"

function Home() {
  return (
    <div className="grid grid-cols-6 gap-4">
      <div className="bg-amber-200">
        <Card
          titulo="Bem vindo!"
          texto="Espero que você seja feliz!"
          img="https://i.imgur.com/LHhsUzR.jpeg"
        />
      </div>

      <div className="col-span-4 bg-blue-300">
        <img src="https://marketplace.canva.com/8-1Kc/MAGoQJ8-1Kc/1/tl/canva-ginger-cat-with-paws-raised-in-air-MAGoQJ8-1Kc.jpg" alt="" />
      </div>

      <div className="bg-emerald-500">
        <h1>teste</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Praesentium libero magnam illum dolorem, necessitatibus perspiciatis
          a natus sunt non voluptatibus minima explicabo unde laudantium
          suscipit accusantium nobis ipsa amet quasi.
        </p>
      </div>

    </div>

  )
}

export default Home