import React, { Component } from "react";

interface ShopProps {
  isShopOpen: boolean;
}

export default class Shop extends Component<ShopProps> {
  render() {
    if (!this.props.isShopOpen) return null;
    return (
      <div
        style={{backgroundColor: "black",
          width: "20%",
          marginLeft: "auto",
          color: "white",
          padding: "10px",
          position:"absolute",
          right:"35px",
          top:"30px",
          borderRadius:"5px"
        }}
      >
        <h2
          style={{
            borderBottom: "1px solid white",
            paddingBottom: "10px",
            marginBottom: "15px",
          }}
        >
          Cart
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "15px",
            gap: "10px",
          }}
        >
          <img
            src="https://product.hstatic.net/200000373523/product/samsung-galaxy-a23-cam-thumb-600x600_dd6990afe83f40a89df9f59c1c9aa4ed.jpg"
            alt="Samsung"
            style={{ width: "30px",
              height: "30px",
              borderRadius: "50%",
              padding:"10px",
              border: "1px solid white"}}
          />
          <p style={{ flex: "1", margin: 0 }}>Điện thoại Samsung Galaxy</p>
          <button style={btn}>+</button>
          <span style={{ padding: "0 5px" }}>1</span>
          <button style={btn}>-</button>
          <span style={{ cursor: "pointer" }}>
            🗑️
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "15px",
            gap: "10px",
          }}
        >
          <img
            src="https://shopdunk.com/images/thumbs/0012390_iphone-14-pro-max-128gb-flash-sale.png"
            alt="Iphone"
            style={{ width: "30px", height: "30px", borderRadius: "50%", padding:"10px", border: "1px solid white"}}
          />
          <p style={{ flex: "1", margin: 0 }}>Điện thoại Iphone14 Promax</p>
          <button style={btn}>+</button>
          <span style={{ padding: "0 5px" }}>1</span>
          <button style={btn}>-</button>
          <span style={{ cursor: "pointer" }}>
            🗑️
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "15px",
            gap: "10px",
          }}
        >
          <img
            src="https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture//Apro/Apro_product_34193/samsung-galaxy-_main_498_1020.png.webp"
            alt="Samsung"
            style={{ width: "30px", height: "30px", borderRadius: "50%", padding:"10px", border: "1px solid white" }}
          />
          <p style={{ flex: "1", margin: 0 }}>Điện thoại Samsung Galaxy</p>
          <button style={btn}>+</button>
          <span style={{ padding: "0 5px" }}>1</span>
          <button style={btn}>-</button>
          <span style={{ cursor: "pointer" }}>
            🗑️
          </span>
        </div>
        <div
          style={{
            borderTop: "1px solid white",
            paddingTop: "10px",
            marginTop: "15px",
            textAlign: "right",
          }}
        >
          <p style={{ margin: 0 }}>Tổng tiền: 61.500.000 đ</p>
        </div>
      </div>
    );
  }
}

const btn = {
  background: "transparent",
  border: "1px solid white",
  color: "white",
  padding: "2px 6px",
  cursor: "pointer",
};
