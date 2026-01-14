import './App.css'
import TextInput from './TextInput/TextInput'

function App() {
  return (
    <>
    <div className=''>
      <TextInput label='Name' placeholder='Enter your name' backgroundColor='red'/>
       <TextInput label='Email' placeholder='Enter your Address' backgroundColor='blue'/>
      <TextInput label='Address' placeholder='Enter your Address' backgroundColor='green'/>
      </div>
    </>
  )
}

export default App
