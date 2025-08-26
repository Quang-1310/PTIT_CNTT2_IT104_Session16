import React, { Component } from 'react'

interface Buttons {
  variant: string
}

export default class StyleButton extends Component<Buttons> {

  render() {
    return (
        <>        
            <button className={`${this.props.variant} btn`}>{this.props.variant}</button>
        </>

    )
  }
}
