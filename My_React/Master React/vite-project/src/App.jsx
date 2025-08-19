import { article } from "./dummy";
import { article2 } from "./dummy";
import { article3 } from "./dummy";
import Card from "./components/card";
const App = () => {
  return(
    <>
    <div>
      <ul>
      {
        article.map((item) => (
          <li key={item.id}><a>{item.name}</a></li>
        ))
      }
        </ul>
      <ul>
      {
        article2.map((item) => (
          <li key={item.id}><a>{item.name}</a></li>
        ))
      }
        </ul>
      <ul>
      {
        article3.map((item) => (
          <li key={item.id}><a>{item.name}</a></li>
        ))
      }
        </ul>
</div>


<div>
<Card name="Bola" stack='frontend' gender='male'/>
</div>
</>   
  )
}

export default App