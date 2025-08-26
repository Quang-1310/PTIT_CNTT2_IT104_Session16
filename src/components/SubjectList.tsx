import React, { Component } from 'react'

interface StateType{
    name: string
}

interface Subjects{
    list: StateType[]
}

export default class SubjectList extends Component<object, Subjects> {
    constructor(props: object){
        super(props)
        this.state = {
            list: [
                {name: "Toán"}, {name: "Văn"}, {name: "Anh"}, {name: "Hoá"}, {name: "Sinh"}
            ]
        }
    }
  render() {
    return (
      <div>
        <h1>Danh sách môn học</h1>
        {this.state.list.map((subject) => {
            return <p style={{border: "1px solid #96cae4", width: "200px", textAlign:"center", padding:"5px", borderRadius:"5px", backgroundColor:"#e3f7fa"}}>{subject.name}</p>
        })}
      </div>
    )
  }
}
