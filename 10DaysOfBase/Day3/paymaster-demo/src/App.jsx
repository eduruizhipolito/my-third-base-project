import "./App.css"
import ClaimReward from "./components/ClaimRewards"

function App(){
    return(
        <div className="app-container">
          <header>
            <h1>Base Account <span className="highlight">Paymaster</span></h1>
            <p className="subtitle">Claim rewards with gasless transactions</p>
          </header>
          <main>
            <ClaimReward/>
          </main>
        </div>
    )
}

export default App
