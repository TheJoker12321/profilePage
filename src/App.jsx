import { useState } from 'react'
import './App.css'
import Card from './components/card/card'
import Form from './components/form/form'
import Header from './components/header/header'
import Navbar from './components/navbar/navbar'

function App() {

  let [flag, setFlag] = useState(true)
  let [name, setName] = useState("")
  let [description, setDescription] = useState("")
  let [gender, setGender] = useState("")
  let [cards, setCard] = useState([])
  


  return (
    <div>
      <div id='profiles' style={flag ?{display : "none" }:{display : "block" }}>
        <Navbar func={setFlag}/>
        <Header />
        <div id='cards'>
          {cards.map((card) => (
            <Card key={cards.indexOf(card)} profile={card}/>
          ))}
        </div>
      </div>
      <div id='forms' style={flag ?{display : "flex" }:{display : "none" }}>
        <Form func={setFlag} setFuncs={[setName, setDescription, setGender, setCard]} cards={cards} profile={[name, description, gender]}/>
      </div>
      {/* <Footer /> */}

    </div>
  )
}

export default App
