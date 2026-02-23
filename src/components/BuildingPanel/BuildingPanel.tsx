import type { Building } from '../../types/building'

interface BuildingPanelProps {
  building: Building | null
  onClose: () => void
}

export function BuildingPanel({ building, onClose }: BuildingPanelProps) {
  if (!building) return null

  return (
    <div className="absolute top-0 right-0 h-full w-96 bg-gray-900 bg-opacity-95 text-white overflow-y-auto z-10 shadow-2xl">
      <div className="p-6">

        <button
          onClick={onClose}
          className="mb-4 text-gray-400 hover:text-white transition-colors"
        >
          ✕ Close
        </button>

        <img
          src={building.imageUrl}
          alt={building.name}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />

        <h2 className="text-2xl font-bold mb-1">{building.name}</h2>
        <p className="text-gray-400 text-sm mb-4">{building.city}, {building.country}</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-800 rounded-lg p-3">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Architect</p>
            <p className="text-sm font-medium">{building.architect}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Year Built</p>
            <p className="text-sm font-medium">
              {building.yearBuilt < 0 ? `${Math.abs(building.yearBuilt)} BC` : building.yearBuilt}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Style</p>
            <p className="text-sm font-medium">{building.architecturalStyle}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Continent</p>
            <p className="text-sm font-medium">{building.continent}</p>
          </div>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed">{building.description}</p>

      </div>
    </div>
  )
}
