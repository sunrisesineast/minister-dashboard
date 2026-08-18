import { useEffect, useMemo } from 'react'
import { CircleMarker, MapContainer, TileLayer, Tooltip, useMap } from 'react-leaflet'
import type { LatLngBoundsExpression } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { IssueHotspot } from '../types/issueDossier'
import './IssueHotspotMap.css'

interface IssueHotspotMapProps {
  center: [number, number]
  zoom: number
  hotspots: IssueHotspot[]
}

function FitHotspotBounds({ hotspots }: { hotspots: IssueHotspot[] }) {
  const map = useMap()

  const bounds = useMemo<LatLngBoundsExpression | null>(() => {
    if (hotspots.length === 0) return null
    const lats = hotspots.map((h) => h.lat)
    const lngs = hotspots.map((h) => h.lng)
    return [
      [Math.min(...lats) - 0.008, Math.min(...lngs) - 0.008],
      [Math.max(...lats) + 0.008, Math.max(...lngs) + 0.008],
    ]
  }, [hotspots])

  useEffect(() => {
    if (!bounds) return
    map.fitBounds(bounds, { padding: [24, 24], maxZoom: 15 })
  }, [map, bounds])

  return null
}

function hotspotRadius(reportCount: number): number {
  return Math.min(22, 10 + reportCount * 0.55)
}

export default function IssueHotspotMap({
  center,
  zoom,
  hotspots,
}: IssueHotspotMapProps) {
  return (
    <MapContainer
      className="issue-hotspot-map"
      center={center}
      zoom={zoom}
      scrollWheelZoom={false}
      attributionControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitHotspotBounds hotspots={hotspots} />
      {hotspots.map((hotspot) => (
        <CircleMarker
          key={hotspot.id}
          center={[hotspot.lat, hotspot.lng]}
          radius={hotspotRadius(hotspot.reportCount)}
          pathOptions={{
            color: '#ba1a1a',
            fillColor: '#ba1a1a',
            fillOpacity: 0.28,
            weight: 2,
          }}
        >
          <Tooltip direction="top" offset={[0, -4]} opacity={1}>
            <div className="issue-hotspot-map__tooltip">
              <strong>{hotspot.label}</strong>
              <span>{hotspot.reportCount} reports</span>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
