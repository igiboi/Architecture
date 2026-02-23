import { useState, useCallback } from 'react'
import { GlobeComponent } from './components/Globe'
import { BuildingPanel } from './components/BuildingPanel'
import { buildings } from './data/buildings'
import type { Building } from './types/building'

function App() {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null)

  const handleBuildingSelect = useCallback((building: Building) => {
    setSelectedBuilding(building)
  }, [])

  const handlePanelClose = useCallback(() => {
    setSelectedBuilding(null)
  }, [])

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <GlobeComponent
        buildings={buildings}
        onBuildingSelect={handleBuildingSelect}
        selectedBuilding={selectedBuilding}
      />
      <BuildingPanel
        building={selectedBuilding}
        onClose={handlePanelClose}
      />
    </div>
  )
}

export default App
