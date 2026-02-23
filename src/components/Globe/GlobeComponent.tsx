import { useEffect, useRef } from 'react'
import GlobeGL from 'globe.gl'
import type { Building } from '../../types/building'

interface GlobeComponentProps {
  buildings: Building[]
  onBuildingSelect: (building: Building) => void
  selectedBuilding: Building | null
}

interface GlobePoint {
  latitude: number
  longitude: number
  building: Building
}

export function GlobeComponent({
  buildings,
  onBuildingSelect,
  selectedBuilding,
}: GlobeComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<InstanceType<typeof GlobeGL> | null>(null)

  // Initialise the globe once on mount
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const globe = new GlobeGL(container)

    globe
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-night.jpg')
      .backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png')
      .pointsData([])
      .pointLat((point) => (point as GlobePoint).latitude)
      .pointLng((point) => (point as GlobePoint).longitude)
      .pointColor(() => '#f59e0b')
      .pointAltitude(0.02)
      .pointRadius(0.4)
      .pointLabel((point) => (point as GlobePoint).building.name)
      .onPointClick((point) => {
        const globePoint = point as GlobePoint
        onBuildingSelect(globePoint.building)
      })

    globeRef.current = globe

    return () => {
      if (container) {
        container.innerHTML = ''
      }
      globeRef.current = null
    }
  }, [onBuildingSelect])

  // Update markers whenever the buildings array changes
  useEffect(() => {
    if (!globeRef.current) return

    const globePoints: GlobePoint[] = buildings.map((building) => ({
      latitude: building.coordinates.latitude,
      longitude: building.coordinates.longitude,
      building,
    }))

    globeRef.current.pointsData(globePoints)
  }, [buildings])

  // Animate camera to the selected building
  useEffect(() => {
    if (!globeRef.current || !selectedBuilding) return

    globeRef.current.pointOfView(
      {
        lat: selectedBuilding.coordinates.latitude,
        lng: selectedBuilding.coordinates.longitude,
        altitude: 1.5,
      },
      1000
    )
  }, [selectedBuilding])

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
    />
  )
}
