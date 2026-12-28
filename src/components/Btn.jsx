import { Component } from "react"

class Btn extends Component{
    render(){
        return(
            <>
            <button onClick={this.props.openModal} type="button" className="bg-red-100 py-2 px-4 w-40 mx-auto text-xl text-amber-900 rounded-full">Open modal</button>
            </>
        )
    }
}

export default Btn