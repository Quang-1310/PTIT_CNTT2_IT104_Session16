import React, { Component } from 'react'
import Navbar from './Navbar';
import ProductCart from './ProductCart';

interface Product {
  id: number;
  name: string;
  price: string;
  img: string;
}

interface State {
  products: Product[];
}


export default class ProductList extends Component<object, State> {

  constructor(props: object) {
    super(props);
    this.state = {
      products: [
        {
          id: 1,
          name: "Điện thoại Samsung Galaxy",
          price: "20.000.000 $",
          img: "https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture//Apro/Apro_product_34193/samsung-galaxy-_main_498_1020.png.webp",
        },
        {
          id: 2,
          name: "Điện thoại Iphone14 Promax",
          price: "20.500.000 $",
          img: "https://shopdunk.com/images/thumbs/0012390_iphone-14-pro-max-128gb-flash-sale.png",
        },
        {
          id: 3,
          name: "Điện thoại Samsung Galaxy",
          price: "21.000.000 $",
          img: "https://product.hstatic.net/200000373523/product/samsung-galaxy-a23-cam-thumb-600x600_dd6990afe83f40a89df9f59c1c9aa4ed.jpg",
        },
        {
          id: 4,
          name: "Điện thoại Iphone11 Promax",
          price: "21.500.000 $",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCMxQrAmfUHrQoPW4GEOJ-9YHQYUDtSqUpiA&s",
        },
        {
          id: 5,
          name: "Điện thoại Samsung Galaxy",
          price: "22.000.000 $",
          img: "https://cdn2.fptshop.com.vn/unsafe/360x0/filters:format(webp):quality(75)/samsung_galaxy_s24_ultra_dd_c4cff3f16c.png",
        },
        {
          id: 6,
          name: "Điện thoại Samsung Galaxy",
          price: "22.500.000 $",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfEjrImZTTJUF_1glKP-YpSCdv1QlmZoP0MQ&s",
        },
        {
          id: 7,
          name: "Điện thoại Oppo A9",
          price: "23.000.000 $",
          img: "https://phucanhcdn.com/media/product/36617_oppo_a9__green__11_1.png",
        },
        {
          id: 8,
          name: "Điện thoại Oppo V5",
          price: "23.500.000 $",
          img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-a9-2020-green-600x600_2.jpg",
        },
      ],
    };
  }

  render() {
    return (
      <div style={{position:"relative"}}>
        <Navbar/>
        <div
          style={{
            display:"flex",
            flexWrap:"wrap",
            gap: "20px",
            padding: "20px",
          }}
        >
          {this.state.products.map((p) => (
            <ProductCart
              key={p.id}
              product={p}
            />
          ))}
        </div>
      </div>
    );
  }
}
