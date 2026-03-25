import { Board } from './components/Board'
import type { PlayerID } from './app/types/types'

const [player_one, player_two] = [{id: 'one' as PlayerID }, {id: 'two' as PlayerID }]

function App() {
  return (
    <>
      <Board players={[player_one, player_two]}/>
    </>
  )
}

export default App
