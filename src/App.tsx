import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Greeting from './Greeting';
import viteLogo from '/vite.svg'
import Counter from './Counter';
import './App.css'
import TextInput from './TextInput';
import UserList from './UserList';

function App() {
  const [count, setCount] = useState(0)

  const users = [
    { id: 1, name: 'Hào Dương' },
    { id: 2, name: 'Lan' },
    { id: 3, name: 'Minh' },
  ];

  return (
    <>
      <div>
      <h1>Demo React + TypeScript</h1>
      <Greeting name="Hào Dương" age={22} />
    </div>

      <div>
        <h2>Count</h2>
        <Counter/>
      </div>

      <div>
        <h2>Text Input</h2>
        <TextInput/>
      </div>

       <div>
        <h2>User List</h2>
        <UserList users={users}/>
      </div>

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
