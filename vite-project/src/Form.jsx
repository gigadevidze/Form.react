import React, { useState } from "react";
import "./Form.scss";

const Form = () => {
  const [data, setData] = useState([]);
  const [user, setUser] = useState({
    name: "",
    email: "",
    username: "",
  });

  function readValue(e) {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  function submitFunc() {
    setData([...data, user]);
    console.log(data);
  }

  return (
    <div className="mainBox">
      <div className="container">
        <div className="left">
          <div className="box"></div>
        </div>
        <div className="right">
          <div className="box">
            <h1>Sign Up</h1>
          </div>
          <div className="box">
            <label htmlFor="text">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name_"
              onChange={readValue}
            />
          </div>
          <div className="box">
            <label htmlFor="email">Emaill</label>
            <input
              type="email"
              placeholder="Email_"
              name="email"
              onChange={readValue}
            />
          </div>
          <div className="box">
            <label htmlFor="text">Username</label>
            <input
              type="text"
              placeholder="Username_"
              name="username"
              onChange={readValue}
            />
          </div>
          <div className="box">
            <label htmlFor="password">Password</label>
            <input type="password" placeholder="************" />
          </div>
          <div className="box">
            <label htmlFor="password">Repeat Password</label>
            <input type="password" placeholder="************" />
          </div>
          <div className="box box-2">
            <input type="radio" />
            <label htmlFor="radio">I agree to the Terms of User</label>
          </div>
          <div className="box box-3">
            <div className="button button-1">
              <button onClick={submitFunc}>Sign Up</button>
            </div>
            <div className="button button-2">
              <button>Sign in →</button>
            </div>
          </div>
        </div>
      </div>
      <table>
        <thead>
          <tr className="thead">
            <th>name</th>
            <th>email</th>
            <th>userName</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.username}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Form;
