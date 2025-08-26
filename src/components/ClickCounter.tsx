import React, { Component } from 'react'

interface StateType{
    count: number
}

export default class ClickCounter extends Component<object, StateType> {
    constructor(props: StateType){
        super(props);
        this.state = {
            count: 0
        }
    }

    handleClick = () => {
        this.setState ((prevState) => ({
            count: prevState.count + 1
        }));
    }

  render() {
    return (
      <div>
        <h1>Số lần click: {this.state.count}</h1>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    )
  }
}
