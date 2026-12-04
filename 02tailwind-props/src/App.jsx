import Card from './components/Card.jsx'
import './App.css'

function App() {
  let myObj = {
    username: "sachin",
    age: 21
  }

  let newArr = [1,2,3,4,5]

  const handleClick = () => {
    alert('Button clicked!')


  }
  return (
    <div className="container">
      <Card username ="vite and react " />
      <Card
        title="Popular this month"
        subtitle="Powered By"
        brand="Uiverse"
        buttonText="Explore More"
        onButtonClick={handleClick}
      />
      </div>

  )
}

export default App