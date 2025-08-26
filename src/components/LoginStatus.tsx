import React, { Component } from 'react'

interface StatusLogin{
    isLoggedIn: boolean
}

export default class LoginStatus extends Component<object, StatusLogin> {
    constructor(props:object){
        super(props)
        this.state = {
          isLoggedIn: true
        }
    }

    hanldeClick = () => {
        this.setState({
          isLoggedIn: !this.state.isLoggedIn
        })
    }

  render() {
    return (
      <div>
        {this.state.isLoggedIn ? "Xin chào User!" : "Vui lòng đăng nhập để tiếp tục"}
        <br />
        <button onClick={this.hanldeClick}>{this.state.isLoggedIn ? "Đăng xuất" : "Đăng nhập"}</button>
      </div>
    )
  }
}
