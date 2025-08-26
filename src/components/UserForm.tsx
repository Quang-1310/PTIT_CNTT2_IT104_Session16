import React, { Component } from 'react'

interface StateType{
    name: string;
    email: string;
    age: string;
    error: string;
    submitted: boolean;
}

export default class UserForm extends Component<object, StateType> {
    constructor(props:object){
        super(props);
        this.state = {
            name: "",
            email: "",
            age: "",
            error: "",
            submitted: false
        }
    }

    checkEamil = (email: string): boolean => {
        return email.includes("@");
    }

    checkAge = (age: number): boolean => {
        return age > 0;
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        this.setState({
            ...this.state,
            [name]: value
        });
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const ageNumber = Number(this.state.age);
        if(!this.checkEamil(this.state.email)){
            this.setState({
                error: "Email không hợp lệ",
                submitted: false
            })
        }
        else if(!this.checkAge(ageNumber)){
            this.setState({
                error: "Tuổi không được âm",
                submitted: false,
            })
        }
        else{
            this.setState({
                error: "",
                submitted: true
            });
        }
    }

    deleteInfor = () => {
        this.setState({
            name: "",
            email: "",
            age: "",
            error: "",
            submitted: false
        })
    }

  render() {
    return (
      <div style={{width:"410px"}}>
        <h1>Nhập thông tin người dùng</h1>
        <form onSubmit={this.handleSubmit} style={{display:"flex", flexDirection:"column"}} action="">
            <input name='name' value={this.state.name} style={{width:"400px", padding:"5px"}} type="text" placeholder='Họ tên' onChange={this.handleInput}/>
            <br />
            <input name='email' value={this.state.email} style={{width:"400px", padding:"5px"}} type="text" placeholder='Email' onChange={this.handleInput}/>
            <br />
            <input name='age' value={this.state.age} style={{width:"400px", padding:"5px", marginBottom:"5px"}} type="text" placeholder='Tuổi' onChange={this.handleInput}/>
            <div style={{display:"flex", justifyContent:"space-between", width:"100%"}}>
                <button type='submit'>Gửi</button>
                <button type="button" onClick={this.deleteInfor}>Xoá tất cả</button>
            </div>
            <p>{this.state.error}</p>
        </form>

        {this.state.submitted &&         
            <div>
                <h1>Thông tin đăng nhập</h1>
                <p>Họ tên: {this.state.name}</p>
                <p>Email: {this.state.email}</p>
                <p>Tuổi: {this.state.age}</p>
            </div>}
      </div>
    )
  }
}
