
import Card from "./componentes/card"
import './App.css'

function App() {
  
  const items = ['Coco', 'Blacky', 'Skam', 'Charly', 'Duke']

  return (
    <section>
      <h1>
        Hola Mundo
      </h1>
      
      <Card  title="Card" description="Esta es una descripcion"/>
      <Card  title="Card" description="Esta es una descripcion 2"/>
      <ul>
        {
        items.map((item, index) =>(
          <li key={index}>
            {item}
          </li>
        )
      )
        }
      </ul>
    </section>
  )
}

export default App
