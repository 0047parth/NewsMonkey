
import './App.css';

import React, { Component } from 'react'
import NavBar from './components/NavBar';
import News from './components/News';
import {
  BrowserRouter as Router,
  Routes,
  Route

} from "react-router-dom";

export default class App extends Component {

  render() {
    return (
      <div>
        <Router>
          <NavBar />
          <Routes>
            <Route path='/' element={<News pageSize={6} country="us" category="general" />} />
            <Route path='/Business' element={<News pageSize={6} country="us" category="Business" />} />
            <Route path='/Entertainment' element={<News pageSize={6} country="us" category="Entertainment" />} />
            <Route path='/General' element={<News pageSize={6} country="us" category="General" />} />
            <Route path='/Health' element={<News pageSize={6} country="us" category="Health" />} />
            <Route path='/Science' element={<News pageSize={6} country="us" category="Science" />} />
            <Route path='/Sports' element={<News pageSize={6} country="us" category="Sports" />} />
            <Route path='/Technology' element={<News pageSize={6} country="us" category="Technology" />} />
          </Routes>
        </Router>
      </div>
    )
  }
}
