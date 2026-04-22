import * as THREE from 'three'
import { InteractiveObject } from './InteractiveObject'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// ─── Matériaux réutilisables ───────────────────────────────────
const woodMat = { color: '#8B5E3C', roughness: 0.8, metalness: 0 }
const darkWoodMat = { color: '#5C3A1E', roughness: 0.9, metalness: 0 }
const wallMat = { color: '#F5E6D3', roughness: 1 }
const floorMat = { color: '#C4956A', roughness: 0.6 }

// ─────────────────────────────────────────────────────────────
//  CHAMBRE — murs, sol, plafond
// ─────────────────────────────────────────────────────────────
export function Room() {
  return (
    <group>
      {/* Sol parquet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial {...floorMat} />
      </mesh>

      {/* Mur du fond */}
      <mesh position={[0, 2.5, -4]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#E8D5B7" roughness={1} />
      </mesh>

      {/* Mur gauche */}
      <mesh position={[-6, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#DEC9A8" roughness={1} />
      </mesh>

      {/* Mur droit */}
      <mesh position={[6, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#DEC9A8" roughness={1} />
      </mesh>

      {/* Plafond */}
      <mesh position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#F5EFE6" roughness={1} />
      </mesh>

      {/* Plinthe sol */}
      <mesh position={[0, 0.05, -3.95]}>
        <boxGeometry args={[12, 0.1, 0.05]} />
        <meshStandardMaterial color="#C4A882" roughness={0.9} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  BUREAU
// ─────────────────────────────────────────────────────────────
export function Desk() {
  return (
    <group position={[1.5, 0, -3]}>
      {/* Plateau */}
      <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.06, 1.2]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>
      {/* Tiroir décoratif */}
      <mesh position={[0.8, 0.65, 0.05]}>
        <boxGeometry args={[0.8, 0.2, 0.05]} />
        <meshStandardMaterial color="#7A5230" roughness={0.7} />
      </mesh>
      {/* Poignée tiroir */}
      <mesh position={[0.8, 0.65, 0.09]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
        <meshStandardMaterial color="#D4A853" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* 4 pieds */}
      {[[-1.4, -0.5], [1.4, -0.5], [-1.4, 0.5], [1.4, 0.5]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.4, z]} castShadow>
          <boxGeometry args={[0.08, 0.82, 0.08]} />
          <meshStandardMaterial {...darkWoodMat} />
        </mesh>
      ))}
      {/* Étagère sous le bureau */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[2.8, 0.04, 0.9]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  LIT
// ─────────────────────────────────────────────────────────────
export function Bed() {
  return (
    <group position={[-2.8, 0, -2]}>
      {/* Cadre */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.25, 3.5]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>
      {/* Matelas */}
      <mesh position={[0, 0.52, 0.1]} castShadow>
        <boxGeometry args={[2.0, 0.2, 3.2]} />
        <meshStandardMaterial color="#F0EAE0" roughness={0.9} />
      </mesh>
      {/* Couverture */}
      <mesh position={[0, 0.65, 0.5]}>
        <boxGeometry args={[1.95, 0.1, 2.2]} />
        <meshStandardMaterial color="#8B6E4E" roughness={0.95} />
      </mesh>
      {/* Oreiller */}
      <mesh position={[0, 0.68, -1.3]}>
        <boxGeometry args={[1.6, 0.15, 0.55]} />
        <meshStandardMaterial color="#F5F0E8" roughness={0.9} />
      </mesh>
      {/* Tête de lit */}
      <mesh position={[0, 1.1, -1.85]} castShadow>
        <boxGeometry args={[2.2, 1.0, 0.12]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>
      {/* Pied de lit */}
      <mesh position={[0, 0.55, 1.85]}>
        <boxGeometry args={[2.2, 0.5, 0.12]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  ÉTAGÈRE MURALE
// ─────────────────────────────────────────────────────────────
export function Shelf() {
  return (
    <group position={[-4.5, 2.8, -3.9]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.06, 0.35]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>
      {/* Supports */}
      {[-1, 1].map((x, i) => (
        <mesh key={i} position={[x * 1.1, -0.2, 0.1]}>
          <boxGeometry args={[0.05, 0.4, 0.05]} />
          <meshStandardMaterial {...darkWoodMat} />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  FENÊTRE
// ─────────────────────────────────────────────────────────────
export function Window() {
  return (
    <group position={[5.95, 2.8, -1]}>
      {/* Cadre extérieur */}
      <mesh rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[2, 2.5, 0.1]} />
        <meshStandardMaterial color="#D4B896" roughness={0.8} />
      </mesh>
      {/* Vitre */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[0, 0, -0.01]}>
        <planeGeometry args={[1.7, 2.2]} />
        <meshStandardMaterial
          color="#87CEEB"
          transparent
          opacity={0.25}
          roughness={0}
          metalness={0.1}
        />
      </mesh>
      {/* Rayons de lumière */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[0, 0, 0.01]}>
        <planeGeometry args={[1.7, 2.2]} />
        <meshStandardMaterial
          color="#FFF5E4"
          transparent
          opacity={0.05}
          emissive="#FFF5E4"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Croisillon */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[0, 0, -0.005]}>
        <boxGeometry args={[0.05, 2.2, 0.02]} />
        <meshStandardMaterial color="#D4B896" />
      </mesh>
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[0, 0, -0.005]}>
        <boxGeometry args={[1.7, 0.05, 0.02]} />
        <meshStandardMaterial color="#D4B896" />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  CHAISE DE BUREAU
// ─────────────────────────────────────────────────────────────
export function Chair() {
  return (
    <group position={[1.5, 0, -1.6]}>
      {/* Assise */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.55, 0.08, 0.55]} />
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </mesh>
      {/* Dossier */}
      <mesh position={[0, 1.0, -0.25]} castShadow>
        <boxGeometry args={[0.5, 0.65, 0.06]} />
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </mesh>
      {/* Pied central */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
        <meshStandardMaterial color="#888" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Roulettes */}
      {[[0.2, 0.2], [-0.2, 0.2], [0.2, -0.2], [-0.2, -0.2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.05, z]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#555" metalness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  TAPIS
// ─────────────────────────────────────────────────────────────
export function Rug() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0.1]} position={[0, 0.005, 0]}>
      <planeGeometry args={[4, 3]} />
      <meshStandardMaterial color="#8B4513" roughness={1} opacity={0.85} transparent />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────
//  LAMPE DE BUREAU (décorative)
// ─────────────────────────────────────────────────────────────
export function DeskLamp() {
  return (
    <group position={[2.6, 0.85, -3.3]}>
      {/* Base */}
      <mesh>
        <cylinderGeometry args={[0.08, 0.12, 0.05, 12]} />
        <meshStandardMaterial color="#B8860B" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Tige */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.5, 8]} />
        <meshStandardMaterial color="#B8860B" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Abat-jour */}
      <mesh position={[0, 0.55, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.18, 0.25, 12, 1, true]} />
        <meshStandardMaterial color="#F4A261" side={THREE.DoubleSide} roughness={0.7} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  PETITES PLANTES DÉCORATIVES (non interactives)
// ─────────────────────────────────────────────────────────────
export function DecorPlant({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Pot */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.1, 0.08, 0.2, 12]} />
        <meshStandardMaterial color="#C1440E" roughness={0.9} />
      </mesh>
      {/* Terre */}
      <mesh position={[0, 0.21, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.02, 12]} />
        <meshStandardMaterial color="#4A3728" roughness={1} />
      </mesh>
      {/* Feuilles */}
      {[0, 1.2, 2.4].map((rot, i) => (
        <mesh key={i} position={[Math.cos(rot) * 0.08, 0.38, Math.sin(rot) * 0.08]} rotation={[0.4, rot, 0.3]}>
          <sphereGeometry args={[0.12, 8, 6]} />
          <meshStandardMaterial color="#2D6A4F" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 1 : CADENAS (Cybersécurité)
// ─────────────────────────────────────────────────────────────
export function Padlock() {
  return (
    <InteractiveObject panelId="padlock" position={[-5.8, 1.5, -1.5]} floatAmplitude={0.03}>
      <group>
        {/* Corps du cadenas */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.22, 0.22, 0.1]} />
          <meshStandardMaterial color="#D4A853" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Arrondis sur le corps */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.115, 0.115, 0.1, 16]} />
          <meshStandardMaterial color="#D4A853" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Anse (U) */}
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1, 0.025, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#B8860B" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Serrure */}
        <mesh position={[0, -0.02, 0.06]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 8]} />
          <meshStandardMaterial color="#8B6914" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Trou de serrure */}
        <mesh position={[0, -0.05, 0.065]}>
          <boxGeometry args={[0.015, 0.025, 0.01]} />
          <meshStandardMaterial color="#2D1B0E" />
        </mesh>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 2 : CALENDRIER (E-Todo)
// ─────────────────────────────────────────────────────────────
export function Calendar() {
  return (
    <InteractiveObject panelId="calendar" position={[1.5, 1.6, -3.85]} floatAmplitude={0.025}>
      <group>
        {/* Corps principal */}
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.65, 0.04]} />
          <meshStandardMaterial color="#F5F0E8" roughness={0.8} />
        </mesh>
        {/* Entête rouge */}
        <mesh position={[0, 0.24, 0.021]}>
          <boxGeometry args={[0.55, 0.17, 0.01]} />
          <meshStandardMaterial color="#E74C3C" roughness={0.7} />
        </mesh>
        {/* Anneaux */}
        {[-0.15, 0, 0.15].map((x, i) => (
          <mesh key={i} position={[x, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.03, 0.01, 8, 16]} />
            <meshStandardMaterial color="#888" metalness={0.8} />
          </mesh>
        ))}
        {/* Grille des jours */}
        {[...Array(5)].map((_, row) =>
          [...Array(7)].map((_, col) => (
            <mesh key={`${row}-${col}`} position={[-0.22 + col * 0.075, 0.08 - row * 0.1, 0.022]}>
              <boxGeometry args={[0.06, 0.07, 0.005]} />
              <meshStandardMaterial
                color={row === 2 && col === 3 ? '#3B82F6' : '#E8E0D0'}
                roughness={0.9}
              />
            </mesh>
          ))
        )}
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 3 : PLANTE (Hackathon)
// ─────────────────────────────────────────────────────────────
export function Plant() {
  const leavesRef = useRef()
  useFrame(({ clock }) => {
    if (leavesRef.current) {
      leavesRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.05
    }
  })

  return (
    <InteractiveObject panelId="plant" position={[0.2, 0.85, -3.85]} floatAmplitude={0.02}>
      <group>
        {/* Pot en terre cuite */}
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.08, 0.25, 12]} />
          <meshStandardMaterial color="#C1440E" roughness={0.85} />
        </mesh>
        {/* Rebord du pot */}
        <mesh position={[0, -0.02, 0]}>
          <torusGeometry args={[0.105, 0.015, 8, 16]} />
          <meshStandardMaterial color="#A0360A" roughness={0.8} />
        </mesh>
        {/* Terre */}
        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.03, 12]} />
          <meshStandardMaterial color="#3D2B1F" roughness={1} />
        </mesh>
        {/* Tige */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.3, 8]} />
          <meshStandardMaterial color="#5C8A3C" roughness={0.8} />
        </mesh>
        {/* Feuilles cluster */}
        <group ref={leavesRef} position={[0, 0.22, 0]}>
          {[
            [0, 0, 0, 0.18],
            [0.12, 0.08, 0.8, 0.14],
            [-0.1, 0.06, -0.7, 0.13],
            [0.08, -0.05, 1.8, 0.15],
            [-0.06, 0.12, 2.5, 0.12],
          ].map(([x, y, rot, r], i) => (
            <mesh key={i} position={[x, y, 0]} rotation={[0.3, rot, 0.2]}>
              <sphereGeometry args={[r, 8, 6]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#2D6A4F' : '#40916C'}
                roughness={0.7}
              />
            </mesh>
          ))}
        </group>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 4 : TABLEAU (Social-média design)
// ─────────────────────────────────────────────────────────────
export function Painting() {
  return (
    <InteractiveObject panelId="painting" position={[-1.5, 2.5, -3.88]} floatAmplitude={0.01}>
      <group>
        {/* Cadre */}
        <mesh castShadow>
          <boxGeometry args={[1.0, 0.75, 0.05]} />
          <meshStandardMaterial color="#8B5E3C" roughness={0.7} metalness={0.1} />
        </mesh>
        {/* Toile intérieure */}
        <mesh position={[0, 0, 0.026]}>
          <boxGeometry args={[0.88, 0.63, 0.01]} />
          <meshStandardMaterial color="#1A0A3E" roughness={0.9} />
        </mesh>
        {/* Éléments de design abstraits */}
        <mesh position={[-0.2, 0.1, 0.033]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#A855F7" roughness={0.5} emissive="#A855F7" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.15, -0.05, 0.033]}>
          <circleGeometry args={[0.1, 32]} />
          <meshStandardMaterial color="#EC4899" roughness={0.5} emissive="#EC4899" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.1, 0.18, 0.033]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.12, 0.12, 0.005]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.5} emissive="#F59E0B" emissiveIntensity={0.2} />
        </mesh>
        {/* Lignes décoratives */}
        {[-0.25, -0.1, 0.05, 0.2, 0.35].map((x, i) => (
          <mesh key={i} position={[x - 0.05, -0.22, 0.033]}>
            <boxGeometry args={[0.02, 0.12, 0.005]} />
            <meshStandardMaterial color={['#A855F7','#EC4899','#3B82F6','#F59E0B','#22C55E'][i]} />
          </mesh>
        ))}
        {/* Clou */}
        <mesh position={[0, 0.4, -0.05]}>
          <cylinderGeometry args={[0.008, 0.008, 0.04, 8]} />
          <meshStandardMaterial color="#999" metalness={0.9} />
        </mesh>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 5 : CHIPS (Next-buy)
// ─────────────────────────────────────────────────────────────
export function Chips() {
  return (
    <InteractiveObject panelId="chips" position={[2.5, 0.88, -3.2]} floatAmplitude={0.035}>
      <group>
        {/* Sachet — corps */}
        <mesh castShadow>
          <cylinderGeometry args={[0.09, 0.1, 0.35, 12]} />
          <meshStandardMaterial color="#F97316" roughness={0.6} />
        </mesh>
        {/* Haut scellé */}
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.09, 0.06, 12]} />
          <meshStandardMaterial color="#EA6700" roughness={0.5} />
        </mesh>
        {/* Bas arrondi */}
        <mesh position={[0, -0.19, 0]}>
          <sphereGeometry args={[0.1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#F97316" roughness={0.6} />
        </mesh>
        {/* Logo / bande */}
        <mesh position={[0, 0.02, 0.1]}>
          <planeGeometry args={[0.14, 0.18]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
        </mesh>
        {/* Texte fictif — bande rouge */}
        <mesh position={[0, 0.02, 0.101]}>
          <planeGeometry args={[0.12, 0.04]} />
          <meshStandardMaterial color="#EF4444" roughness={0.8} />
        </mesh>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 6 : LIVRE ALICE
// ─────────────────────────────────────────────────────────────
export function Book() {
  return (
    <InteractiveObject panelId="book" position={[-4.2, 2.84, -3.9]} floatAmplitude={0.025}>
      <group rotation={[0, 0.15, 0]}>
        {/* Couverture avant */}
        <mesh position={[0, 0, 0.07]} castShadow>
          <boxGeometry args={[0.26, 0.36, 0.02]} />
          <meshStandardMaterial color="#EC4899" roughness={0.7} />
        </mesh>
        {/* Pages */}
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.34, 0.12]} />
          <meshStandardMaterial color="#FAF7F0" roughness={0.95} />
        </mesh>
        {/* Couverture arrière */}
        <mesh position={[0, 0, -0.07]}>
          <boxGeometry args={[0.26, 0.36, 0.02]} />
          <meshStandardMaterial color="#BE185D" roughness={0.7} />
        </mesh>
        {/* Dos du livre */}
        <mesh position={[-0.14, 0, 0]}>
          <boxGeometry args={[0.02, 0.36, 0.16]} />
          <meshStandardMaterial color="#9D174D" roughness={0.6} />
        </mesh>
        {/* Titre (bande dorée) */}
        <mesh position={[0.01, 0.05, 0.082]}>
          <planeGeometry args={[0.2, 0.06]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.5} emissive="#F59E0B" emissiveIntensity={0.1} />
        </mesh>
        {/* Décoration — lapin blanc silhouette */}
        <mesh position={[0.01, -0.06, 0.082]}>
          <circleGeometry args={[0.04, 16]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
        </mesh>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 7 : LAPTOP (À propos / Contact)
// ─────────────────────────────────────────────────────────────
export function Laptop() {
  const screenRef = useRef()

  useFrame(({ clock }) => {
    if (screenRef.current) {
      // Légère pulsation de l'écran
      screenRef.current.material.emissiveIntensity =
        0.4 + Math.sin(clock.elapsedTime * 1.5) * 0.08
    }
  })

  return (
    <InteractiveObject panelId="laptop" position={[1.5, 0.9, -3.1]} floatAmplitude={0.02}>
      <group>
        {/* Base (clavier) */}
        <mesh position={[0, -0.02, 0.1]} castShadow>
          <boxGeometry args={[0.7, 0.04, 0.48]} />
          <meshStandardMaterial color="#2D2D2D" roughness={0.4} metalness={0.6} />
        </mesh>
        {/* Pavé tactile */}
        <mesh position={[0, -0.001, 0.26]}>
          <boxGeometry args={[0.22, 0.003, 0.14]} />
          <meshStandardMaterial color="#3A3A3A" roughness={0.3} metalness={0.5} />
        </mesh>
        {/* Touches (rangées) */}
        {[-0.12, -0.03, 0.06, 0.15].map((z, ri) =>
          [...Array(10)].map((_, ci) => (
            <mesh key={`${ri}-${ci}`} position={[-0.27 + ci * 0.06, 0.022, z]}>
              <boxGeometry args={[0.05, 0.008, 0.045]} />
              <meshStandardMaterial color="#1A1A1A" roughness={0.5} />
            </mesh>
          ))
        )}
        {/* Charnière */}
        <mesh position={[0, 0, -0.14]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 0.6, 12]} />
          <meshStandardMaterial color="#555" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Écran (lid) — légèrement ouvert */}
        <group position={[0, 0.02, -0.14]} rotation={[-1.15, 0, 0]}>
          {/* Cadre écran */}
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.7, 0.45, 0.025]} />
            <meshStandardMaterial color="#2D2D2D" roughness={0.4} metalness={0.6} />
          </mesh>
          {/* Dalle */}
          <mesh ref={screenRef} position={[0, 0.22, 0.013]}>
            <boxGeometry args={[0.63, 0.38, 0.005]} />
            <meshStandardMaterial
              color="#0a0a1a"
              emissive="#4F7CFF"
              emissiveIntensity={0.4}
              roughness={0.1}
            />
          </mesh>
          {/* Logo pomme fictif */}
          <mesh position={[0, 0.22, -0.013]}>
            <circleGeometry args={[0.04, 16]} />
            <meshStandardMaterial
              color="#ccc"
              metalness={0.6}
              roughness={0.3}
              emissive="#aaa"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      </group>
    </InteractiveObject>
  )
}