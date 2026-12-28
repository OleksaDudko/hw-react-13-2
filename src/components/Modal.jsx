import { Component } from "react";


class Modal extends Component{
    state = {
        name: ""
    }

    componentDidMount(){
        window.addEventListener("keydown", this.handleEscClose)
    }

    componentWillUnmount(){
        window.removeEventListener("keydown", this.handleEscClose)
    }

    handleEscClose = (e) => {
        if (e.code === "Escape") {
            this.props.closeModal()
        }
    }

    handleBackdropClose = (e) => {
        if (e.target === e.currentTarget) {
            this.props.closeModal()
        }
    }

    render(){
        return(
            <>
            <div onClick={this.handleBackdropClose} className="fixed top-0 right-0 left-0 bottom-0 bg-black/50 flex justify-center items-center">
                <div className="h-64 w-96 rounded-xl bg-white p-4 shadow-lg relative flex justify-center items-center flex-col gap-4">
                    <button onClick={this.props.closeModal} type="button" className="absolute top-4 right-4">x</button>
                    <input type="text" placeholder="Enter your name" value={this.state.name} onChange={(e) => this.setState({name: e.target.value})} className="block w-full border-red-300 border-solid border h-10 pl-3"/>
                    <button type="submit" className="block w-full border-red-900 border-solid border h-10 text-orange pl-3">Sent</button>
                </div>
            </div>
            </>
        )
    }
}

export default Modal