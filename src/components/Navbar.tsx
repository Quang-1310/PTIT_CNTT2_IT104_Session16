import React, { Component } from 'react'
import Shop from './Shop'

interface StatusShop{
  isShopOpen: boolean
}

export default class Navbar extends Component<object, StatusShop> {
    constructor(props:object){
          super(props)
          this.state = {
              isShopOpen:false,
          }
    }

    handleClickShop = () => {
      this.setState({
        isShopOpen: !this.state.isShopOpen
      })
    }

   render() {
    return (
      <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "orange",
          padding: "10px 20px",
          color: "white",
        }}
      >
        <div style={{ display: "flex", gap: "20px" }}>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Trang chủ
          </a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Danh sách sản phẩm
          </a>
        </div>
        <div style={{ position: "relative" }}>
          <span onClick={this.handleClickShop} style={{cursor:"pointer"}} >🛒</span>
        </div>
      </nav>
      {this.state.isShopOpen && <Shop isShopOpen={this.state.isShopOpen} />}      
      </>
    );
  }
}
