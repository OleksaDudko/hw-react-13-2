import { Component } from 'react'
import './App.css'
import Modal from './components/Modal'
import Btn from './components/Btn'


class App extends Component{
  state = {
    isModal: false,
  }

  toggleModal = () => {
    this.setState((prev) => {
      return{
        isModal: !prev.isModal
    }
    })


  }
  render(){
    return(
      <>
      <Btn openModal={this.toggleModal}/>
      {this.state.isModal && <Modal closeModal={this.toggleModal}/>}
      </>
    )
  }
}

export default App
