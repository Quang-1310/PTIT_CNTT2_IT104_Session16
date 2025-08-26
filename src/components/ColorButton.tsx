import React, { Component } from 'react'
import StyleButton from './StyleButton'


export default class ColorButton extends Component {
  render() {
    return (
      <div style={{padding: "20px" }}>
        <StyleButton variant="primary"/>
        <StyleButton variant="secondary"/>
        <StyleButton variant="success"/>
        <StyleButton variant="warning"/>
        <StyleButton variant="danger"/>
        <StyleButton variant="info"/>
        <StyleButton variant="light"/>
        <StyleButton variant="dark"/>
        <StyleButton variant="link"/>
    </div>
    )
  }
}
