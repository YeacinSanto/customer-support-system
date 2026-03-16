import { Suspense, useState } from 'react'
import './App.css'
import Hero from './Components/Hero/Hero'
import NavBar from './Components/NavBar/NavBar'
import Main from './Components/Main/Main'
import Footer from './Components/Footer/Footer'

const fetchIssues = async () =>{
  const res = await fetch("/issue.json")
  return res.json()
}

const issuesPromise = fetchIssues()

function App() {

  const [cart, setCart] = useState([])
  const [inProgress, setInProgress] = useState(0)
  const [resolved, setResolved] = useState(0)

  return (
    <div className="w-11/12 mx-auto">
      <NavBar></NavBar>

      <Hero inProgress={inProgress} resolved={resolved}></Hero>

      <Suspense fallback={<p>Loading issues...</p>}>
        <Main
          issuesPromise={issuesPromise}
          cart={cart}
          setCart={setCart}
          inProgress={inProgress}
          setInProgress={setInProgress}
          resolved={resolved}
          setResolved={setResolved}
        />
      </Suspense>
      <Footer></Footer>

    </div>
  )
}

export default App