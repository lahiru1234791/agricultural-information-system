import CropList from './components/CropList'
import HistoryChart from './components/HistoryChart'

function App() {
  return (
    <main>
      <h1>Agricultural Information System</h1>
      <p>Crop and paddy information for Sri Lanka.</p>
      <HistoryChart />
      <CropList />
      <footer>Data source: Department of Agriculture, Sri Lanka</footer>
    </main>
  )
}

export default App