import React, { Component } from 'react'
import './App.css';

export default class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name:"@Apple",
      role:"Discover Gravity",
      bio:"One apple a day, Keep doctor away",
      status: [{label:"Posts",value:"1"},
        {label:"Follower",value:"677 M"},
        {label:"Following",value:"1"} ]
    }}
  }
  render() {
    const {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL; // THIS LINE REQUIRE WHEN WE DEPLOYE IT IN GIT-HUB.
    return (
      
      <div>
        <h1>Welcome in my Insta Profile</h1>
        <div className='app'>
                <div className='profile'>
                    <img src={"https://th.bing.com/th/id/OIP.4hD6TRxrjnZUY_tRj5BA3gHaHa?w=168&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"} alt='' />
                    <div className='info'>
                        <legend className='name'>{data.name}</legend>
                        <legend className='role'>{data.role}</legend>
                        <legend className='bio'>{data.bio}</legend>
                        <div className="actions">
                          <button className='follow'>Follow</button>
                          <button className='message'>Message</button>
                        </div>
                    </div>
                </div>
                <div className='status'>
                    {data.status.map((d)=>(
                        <div className='info'>
                            <legend className='value'>{d.value}</legend>
                            <legend className='label'>{d.label.toUpperCase()}</legend>
                        </div>
                    ))}
                </div>
            </div>
      </div>
    )
  }
}