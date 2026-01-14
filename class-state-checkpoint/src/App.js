import React from 'react';
import './App.css';
import Profil from './Components/Profil';

class App extends React.Component{
  constructor(){
    super()

    this.state={
      Person : { 
        fullName :"WALID",
        bio : "Cool",
        imgSrc : "https://img.static-rmg.be/a/view/q75/w1920/h1080/f50.00,50.00/6482544/unnamed-file-jpg.jpg",
        profession : "Student"},

      show : false
    }
 
  }

  render(){
    return(
      <div>
        <button onClick={()=> this.setState({show : !this.state.show})}>SHOW</button>
        {
          this.state.show &&  <Profil Person={this.state.Person}/>
        }
       
      </div>
    )
  }
}

export default App;