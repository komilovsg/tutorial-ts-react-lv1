import './App.css'
import { Button } from './components/Button'

function App() {
  return (
    <>
      <div>
      </div>
      <div className="card">
        <Button
        label={"Hello"}
        variant="primary"
        onClick={() => {}}
        />
        <Button
        icon={"icon"}
        variant="icon"
        onClick={() => {}}
        />
        <Button
        href="https://www.google.com"
        target="_blank"
        label="Google"
        variant="link"
        onClick={() => {}}
        />
      </div>
    </>
  )
}

export default App
