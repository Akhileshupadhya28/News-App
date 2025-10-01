import './App.css';
import React, { Component } from 'react'
import NavBar from './cmoponents/NavBar';
import News from './cmoponents/News';
import {
  BrowserRouter as Router ,
  Routes,
  Route
} from 'react-router-dom';
export default class App extends Component {
  pageSize= 15 ;
  apiKey = process.env.REACT_APP_NEWS_API_KEY

  render() {
    return (
      <div>
       <Router>
          <NavBar />
              <Routes>
                <Route exact path="/Home" element={<News key="Home" apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="" />} />
                <Route exact path="/Business" element={<News key="Business" apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="Business" />} />
                <Route exact path="/Entertainment" element={<News key="Entertainment" apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="Entertainment" />} />
                <Route exact path="/health" element={<News key="health"  apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="health" />} />
                <Route exact path="/science" element={<News key="science" apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="science" />} />
                <Route exact path="/sports" element={<News key="sports" apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="sports" />} />
                <Route exact path="technology/" element={<News key="technology" apiKey={this.apiKey} pageSize={this.pageSize} country="us" category="technology" />} />
              </Routes>
        </Router>
      </div>
    )
  }
}
