import { useState } from 'react'
import './App.css'
import { Typography } from 'antd';
import Uploader from './components/Uploader'
import JobCards from './components/JobCards'

const App = () => {
  const { Title } = Typography;

  const [jobs, setJobs] = useState([]);

  return (
    <div className="container">
      <div className="div1" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }} ><Title>MeetWise</Title></div>
      <div className="row-below">
        <div className="div2"><JobCards jobs={jobs} setJobs={setJobs} /></div>
        <div className="div3"><Uploader jobs={jobs} setJobs={setJobs} /></div>
      </div>
    </div>
  )
}

export default App
