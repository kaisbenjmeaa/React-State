import React from 'react';

class Profil extends React.Component{
  constructor(props){
    super(props)

    this.state={
        count : 0
    }
    console.log(this)
  }

componentDidMount(){
    setInterval(() => this.setState({count : this.state.count +1}) , 1000);
}

  render(){
    return(
      <div>
        <h1>{this.state.count}</h1>
        <h1>{this.props.Person.fullName}</h1>
      </div>
    )
  }
}

export default Profil;