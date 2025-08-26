import React, { Component } from 'react'

interface Theme{
    isDarkMode: boolean
}

export default class ThemeSwitcher extends Component<object, Theme> {
    constructor(props: object){
        super(props);
        this.state = {
            isDarkMode: false,
        }
    }

    hanldeClick = () => {
        this.setState((prevState) => ({
            isDarkMode: prevState.isDarkMode === false ? true : false,
        }));
    }

  render() {

    const themeStyle = {
        backgroundColor: this.state.isDarkMode ? "black" : "white",
        color: this.state.isDarkMode ? "white" : "black",
        height: "100vh"
    };
    return (
      <div style={themeStyle}>
        <h1 style={{color: this.state.isDarkMode ? "white" : "black"}}>{this.state.isDarkMode ? "🌙 Chế độ tối đang bật"  : "☀️ Chế độ sáng đang bật"}</h1>
        <button type='button' onClick={this.hanldeClick}>Chuyển theme</button>
      </div>
    )
  }
}
