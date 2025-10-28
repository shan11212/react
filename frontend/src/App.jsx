import { Component } from "react";
import "./App.css"

class App extends Component{
  constructor(){
    super()

    this.state={
      demo:"hello",
      name:"welcome"
    }


  }

  render(){
    return(
      <div>
        <h1>{this.state.demo}</h1>
        <h2>{this.state.name}</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga tempore minima est praesentium dolor, dicta sunt culpa esse eaque consequuntur libero molestiae corrupti iure vel enim, eos provident nostrum a?</p>
      </div>
      
    )
  }


}

export default App