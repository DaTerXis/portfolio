import * as THREE from 'three'
import { InteractiveObject } from './InteractiveObject'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// ─────────────────────────────────────────────────────────────
//  CHAMBRE — murs, sol, plafond
// ─────────────────────────────────────────────────────────────
export function Room() {
  return (
    <group>
      {/* Sol parquet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#C4956A" roughness={0.6} />
      </mesh>

      {/* Mur du fond (derrière) */}
      <mesh position={[0, 2.5, -5]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#E8D5B7" roughness={1} />
      </mesh>

      {/* Mur gauche */}
      <mesh position={[-6, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#DEC9A8" roughness={1} />
      </mesh>

      {/* Mur droit — simple, sans fenêtre ni tableau */}
      <mesh position={[6, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#DEC9A8" roughness={1} />
      </mesh>

      {/* Plafond */}
      <mesh position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#F5EFE6" roughness={1} />
      </mesh>

      {/* Plinthe bas */}
      <mesh position={[0, 0.05, -4.95]}>
        <boxGeometry args={[12, 0.1, 0.05]} />
        <meshStandardMaterial color="#C4A882" roughness={0.9} />
      </mesh>
      <mesh position={[-5.95, 0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[10, 0.1, 0.05]} />
        <meshStandardMaterial color="#C4A882" roughness={0.9} />
      </mesh>
      <mesh position={[5.95, 0.05, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[10, 0.1, 0.05]} />
        <meshStandardMaterial color="#C4A882" roughness={0.9} />
      </mesh>

      {/* Porte gauche (mur gauche) */}
      <mesh position={[-5.93, 1.3, 1.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[1.6, 2.6, 0.06]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.7} />
      </mesh>
      {/* Encadrement porte */}
      <mesh position={[-5.93, 2.65, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[1.7, 0.1, 0.08]} />
        <meshStandardMaterial color="#6B4423" roughness={0.6} />
      </mesh>
      <mesh position={[-5.93, 1.3, 0.72]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.08, 2.7, 0.08]} />
        <meshStandardMaterial color="#6B4423" roughness={0.6} />
      </mesh>
      <mesh position={[-5.93, 1.3, 2.28]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.08, 2.7, 0.08]} />
        <meshStandardMaterial color="#6B4423" roughness={0.6} />
      </mesh>
      {/* Poignée de porte */}
      <mesh position={[-5.8, 1.3, 2.15]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.12, 12]} />
        <meshStandardMaterial color="#D4A853" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  BUREAU
// ─────────────────────────────────────────────────────────────
export function Desk() {
  return (
    <group position={[1.5, 0, -4.3]}>
      {/* Plateau */}
      <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.06, 1.2]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
      </mesh>
      {/* 4 pieds */}
      {[[-1.4, -0.48], [1.4, -0.48], [-1.4, 0.48], [1.4, 0.48]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.41, z]} castShadow>
          <boxGeometry args={[0.08, 0.82, 0.08]} />
          <meshStandardMaterial color="#5C3A1E" roughness={0.9} />
        </mesh>
      ))}
      {/* Étagère basse */}
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[2.8, 0.04, 0.9]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  LIT
// ─────────────────────────────────────────────────────────────
export function Bed() {
  return (
    <group position={[-3, 0, -2.9]}>
      {/* Cadre */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.28, 3.5]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
      </mesh>
      {/* Matelas */}
      <mesh position={[0, 0.5, 0.1]} castShadow>
        <boxGeometry args={[2.0, 0.18, 3.2]} />
        <meshStandardMaterial color="#F0EAE0" roughness={0.9} />
      </mesh>
      {/* Couverture */}
      <mesh position={[0, 0.62, 0.6]}>
        <boxGeometry args={[1.95, 0.1, 2.2]} />
        <meshStandardMaterial color="#8B6E4E" roughness={0.95} />
      </mesh>
      {/* Oreiller */}
      <mesh position={[0, 0.65, -1.3]}>
        <boxGeometry args={[1.6, 0.13, 0.55]} />
        <meshStandardMaterial color="#F5F0E8" roughness={0.9} />
      </mesh>
      {/* Tête de lit */}
      <mesh position={[0, 1.05, -1.85]} castShadow>
        <boxGeometry args={[2.2, 1.0, 0.12]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
      </mesh>
      {/* Pied de lit */}
      <mesh position={[0, 0.52, 1.85]}>
        <boxGeometry args={[2.2, 0.52, 0.12]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  ÉTAGÈRE MURALE
// ─────────────────────────────────────────────────────────────
export function Shelf() {
  return (
    <group position={[-4.5, 2.8, -4.95]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.06, 0.35]} />
        <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
      </mesh>
      {[-1.1, 1.1].map((x, i) => (
        <mesh key={i} position={[x, -0.22, 0.1]}>
          <boxGeometry args={[0.05, 0.44, 0.06]} />
          <meshStandardMaterial color="#5C3A1E" roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  CHAISE — pieds reliés correctement
// ─────────────────────────────────────────────────────────────
export function Chair() {
  return (
    <group position={[1.5, 0, -2.4]}>
      {/* Assise */}
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[0.55, 0.07, 0.55]} />
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </mesh>
      {/* Dossier */}
      <mesh position={[0, 0.95, -0.25]} castShadow>
        <boxGeometry args={[0.5, 0.62, 0.06]} />
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </mesh>
      {/* Liaison dossier → assise */}
      <mesh position={[0, 0.67, -0.25]}>
        <boxGeometry args={[0.44, 0.06, 0.06]} />
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </mesh>

      {/* Tige centrale (piston) */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.44, 10]} />
        <meshStandardMaterial color="#777" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Base étoile — 5 branches */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.22, 0.04, Math.sin(angle) * 0.22]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[0.44, 0.03, 0.04]} />
            <meshStandardMaterial color="#666" metalness={0.6} roughness={0.4} />
          </mesh>
        )
      })}

      {/* Roulettes — au bout de chaque branche, bien connectées */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.38, 0.04, Math.sin(angle) * 0.38]}
          >
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color="#444" metalness={0.5} roughness={0.5} />
          </mesh>
        )
      })}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  TAPIS
// ─────────────────────────────────────────────────────────────
export function Rug() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0.1]} position={[0.5, 0.005, -1]}>
      <planeGeometry args={[4.5, 3]} />
      <meshStandardMaterial color="#8B4513" roughness={1} opacity={0.8} transparent />
    </mesh>
  )
}

// ─────────────────────────────────────────────────────────────
//  LAMPE DE BUREAU
// ─────────────────────────────────────────────────────────────
export function DeskLamp() {
  return (
    <group position={[2.6, 0.85, -4.5]}>
      <mesh>
        <cylinderGeometry args={[0.08, 0.12, 0.04, 12]} />
        <meshStandardMaterial color="#B8860B" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.52, 8]} />
        <meshStandardMaterial color="#B8860B" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.56, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.17, 0.22, 12, 1, true]} />
        <meshStandardMaterial color="#F4A261" side={THREE.DoubleSide} roughness={0.7} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  PLANTES DÉCORATIVES
// ─────────────────────────────────────────────────────────────
export function DecorPlant({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.1, 0.08, 0.22, 12]} />
        <meshStandardMaterial color="#C1440E" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.02, 12]} />
        <meshStandardMaterial color="#4A3728" roughness={1} />
      </mesh>
      {[0, 1.2, 2.4].map((rot, i) => (
        <mesh key={i} position={[Math.cos(rot) * 0.08, 0.4, Math.sin(rot) * 0.08]} rotation={[0.4, rot, 0.3]}>
          <sphereGeometry args={[0.13, 8, 6]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#2D6A4F' : '#40916C'} roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 1 : CADENAS SUR LA PORTE (Cybersécurité)
//  Positionné sur la porte du mur gauche
// ─────────────────────────────────────────────────────────────
export function Padlock() {
  return (
    <InteractiveObject
      panelId="padlock"
      position={[-5.8, 1.2, 2.15]}
      floatAmplitude={0}
      staticRotation={[0, Math.PI / 2, 0]}
    >
      <group rotation={[0, 0, 0]}>
        
        {/* CORPS PRINCIPAL - Laiton (Brass) */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.13, 0.14, 0.07]} />
          <meshStandardMaterial color="#D4A853" metalness={0.85} roughness={0.2} />
        </mesh>
        
        {/* ARRINDI BAS DU CORPS */}
        {/* Couché sur l'axe Z pour s'aligner parfaitement sous la boîte */}
        <mesh position={[0, -0.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.07, 32]} />
          <meshStandardMaterial color="#D4A853" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* ANSE (U) - Acier (Silver) */}
        <group>
          {/* Courbe du haut */}
          <mesh position={[0, 0.12, 0]}>
            <torusGeometry args={[0.045, 0.015, 16, 32, Math.PI]} />
            <meshStandardMaterial color="#E5E7EB" metalness={0.9} roughness={0.15} />
          </mesh>
          {/* Jambe gauche */}
          <mesh position={[-0.045, 0.095, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.05, 16]} />
            <meshStandardMaterial color="#E5E7EB" metalness={0.9} roughness={0.15} />
          </mesh>
          {/* Jambe droite (plus longue pour s'ancrer dans le corps) */}
          <mesh position={[0.045, 0.08, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.08, 16]} />
            <meshStandardMaterial color="#E5E7EB" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>

        {/* TROU DE SERRURE - Face avant */}
        {/* Avancé à z=0.036 pour éviter le Z-fighting avec la face avant du corps (0.035) */}
        <group position={[0, -0.02, 0.036]}>
          {/* Cercle supérieur */}
          <mesh position={[0, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.005, 16]} />
            <meshStandardMaterial color="#1A1A1A" roughness={0.9} />
          </mesh>
          {/* Fente inférieure */}
          <mesh position={[0, 0.002, 0]}>
            <boxGeometry args={[0.006, 0.02, 0.005]} />
            <meshStandardMaterial color="#1A1A1A" roughness={0.9} />
          </mesh>
        </group>
        
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 2 : CALENDRIER (E-Todo)
// ─────────────────────────────────────────────────────────────
export function Calendar() {
  return (
    <InteractiveObject panelId="calendar" position={[1.5, 1.55, -4.92]} floatAmplitude={0} staticRotation={[0, 0, 0]}>
      <group>
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.62, 0.03]} />
          <meshStandardMaterial color="#F5F0E8" roughness={0.8} />
        </mesh>
        {/* Entête rouge */}
        <mesh position={[0, 0.23, 0.017]}>
          <boxGeometry args={[0.52, 0.16, 0.008]} />
          <meshStandardMaterial color="#E74C3C" roughness={0.7} />
        </mesh>
        {/* Anneaux */}
        {[-0.14, 0, 0.14].map((x, i) => (
          <mesh key={i} position={[x, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.028, 0.01, 8, 16]} />
            <meshStandardMaterial color="#888" metalness={0.8} />
          </mesh>
        ))}
        {/* Grille jours */}
        {[...Array(5)].map((_, row) =>
          [...Array(7)].map((_, col) => (
            <mesh key={`${row}-${col}`} position={[-0.21 + col * 0.072, 0.07 - row * 0.095, 0.02]}>
              <boxGeometry args={[0.058, 0.066, 0.004]} />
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
      leavesRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.04
    }
  })

  return (
    <InteractiveObject panelId="plant" position={[0.5, 1.1, -4.80]} floatAmplitude={0} staticRotation={[0, 0, 0]}>
      <group>
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.08, 0.24, 12]} />
          <meshStandardMaterial color="#C1440E" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.015, 0]}>
          <torusGeometry args={[0.105, 0.014, 8, 16]} />
          <meshStandardMaterial color="#A0360A" roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.025, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.025, 12]} />
          <meshStandardMaterial color="#3D2B1F" roughness={1} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.013, 0.013, 0.28, 8]} />
          <meshStandardMaterial color="#5C8A3C" roughness={0.8} />
        </mesh>
        <group ref={leavesRef} position={[0, 0.22, 0]}>
          {[
            [0, 0, 0, 0.17],
            [0.11, 0.07, 0.8, 0.13],
            [-0.09, 0.05, -0.7, 0.12],
            [0.07, -0.04, 1.8, 0.14],
            [-0.05, 0.11, 2.5, 0.11],
          ].map(([x, y, rot, r], i) => (
            <mesh key={i} position={[x, y, 0]} rotation={[0.3, rot, 0.2]}>
              <sphereGeometry args={[r, 8, 6]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#2D6A4F' : '#40916C'} roughness={0.7} />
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
    <InteractiveObject
      panelId="painting"
      position={[-1.5, 2.5, -4.92]}
      floatAmplitude={0}
      staticRotation={[0, 0, 0]}
      glowRadius={1}   // ← augmente cette valeur (défaut = 0.52)
    >      <group>
        {/* Cadre */}
        <mesh castShadow>
          <boxGeometry args={[1.0, 0.72, 0.04]} />
          <meshStandardMaterial color="#8B5E3C" roughness={0.7} metalness={0.1} />
        </mesh>
        {/* Toile */}
        <mesh position={[0, 0, 0.022]}>
          <boxGeometry args={[0.86, 0.58, 0.01]} />
          <meshStandardMaterial color="#1A0A3E" roughness={1} />
        </mesh>
        {/* Éléments graphiques abstraits */}
        <mesh position={[-0.18, 0.09, 0.03]}>
          <circleGeometry args={[0.14, 32]} />
          <meshStandardMaterial color="#A855F7" roughness={0.4} emissive="#A855F7" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.14, -0.04, 0.03]}>
          <circleGeometry args={[0.09, 32]} />
          <meshStandardMaterial color="#EC4899" roughness={0.4} emissive="#EC4899" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.1, 0.17, 0.03]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.11, 0.11, 0.004]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.4} emissive="#F59E0B" emissiveIntensity={0.25} />
        </mesh>
        {[-0.28, -0.14, 0, 0.14, 0.28].map((x, i) => (
          <mesh key={i} position={[x, -0.22, 0.03]}>
            <boxGeometry args={[0.018, 0.1, 0.004]} />
            <meshStandardMaterial color={['#A855F7','#EC4899','#3B82F6','#F59E0B','#22C55E'][i]} />
          </mesh>
        ))}
        {/* Clou */}
        <mesh position={[0, 0.38, -0.04]}>
          <cylinderGeometry args={[0.007, 0.007, 0.035, 8]} />
          <meshStandardMaterial color="#999" metalness={0.9} />
        </mesh>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 5 : CADDIE / PANIER D'ACHAT (Next-buy)
//  Reconnaissable immédiatement — panier de supermarché stylisé
// ─────────────────────────────────────────────────────────────
export function ShoppingCart() {
  return (
    <InteractiveObject panelId="chips" position={[2.6, 1, -4]} floatAmplitude={0} staticRotation={[0, 0.3, 0]}>
      <group scale={0.9}>
        {/* Panier — fond */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.32, 0.02, 0.22]} />
          <meshStandardMaterial color="#1A6FBF" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Panier — parois (grille simulée) côté avant */}
        <mesh position={[0, 0.1, 0.11]}>
          <boxGeometry args={[0.32, 0.2, 0.015]} />
          <meshStandardMaterial color="#1A6FBF" metalness={0.7} roughness={0.3} wireframe />
        </mesh>
        {/* Côté arrière */}
        <mesh position={[0, 0.1, -0.11]}>
          <boxGeometry args={[0.32, 0.2, 0.015]} />
          <meshStandardMaterial color="#1A6FBF" metalness={0.7} roughness={0.3} wireframe />
        </mesh>
        {/* Côté gauche */}
        <mesh position={[-0.16, 0.1, 0]}>
          <boxGeometry args={[0.015, 0.2, 0.22]} />
          <meshStandardMaterial color="#1A6FBF" metalness={0.7} roughness={0.3} wireframe />
        </mesh>
        {/* Côté droit */}
        <mesh position={[0.16, 0.1, 0]}>
          <boxGeometry args={[0.015, 0.2, 0.22]} />
          <meshStandardMaterial color="#1A6FBF" metalness={0.7} roughness={0.3} wireframe />
        </mesh>

        {/* Bords solides haut du panier */}
        <mesh position={[0, 0.21, 0.11]}>
          <boxGeometry args={[0.34, 0.018, 0.018]} />
          <meshStandardMaterial color="#1558A0" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.21, -0.11]}>
          <boxGeometry args={[0.34, 0.018, 0.018]} />
          <meshStandardMaterial color="#1558A0" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[-0.16, 0.21, 0]}>
          <boxGeometry args={[0.018, 0.018, 0.24]} />
          <meshStandardMaterial color="#1558A0" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.16, 0.21, 0]}>
          <boxGeometry args={[0.018, 0.018, 0.24]} />
          <meshStandardMaterial color="#1558A0" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Tige de poussée (handle) */}
        <mesh position={[0, 0.33, -0.11]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.32, 0.025, 0.025]} />
          <meshStandardMaterial color="#0D3F7A" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Montants handle */}
        {[-0.14, 0.14].map((x, i) => (
          <mesh key={i} position={[x, 0.27, -0.11]}>
            <boxGeometry args={[0.018, 0.12, 0.018]} />
            <meshStandardMaterial color="#0D3F7A" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}

        {/* Tige avant inclinée */}
        <mesh position={[0, -0.06, 0.18]} rotation={[0.55, 0, 0]}>
          <boxGeometry args={[0.3, 0.015, 0.015]} />
          <meshStandardMaterial color="#1558A0" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Roues avant */}
        {[-0.12, 0.12].map((x, i) => (
          <mesh key={i} position={[x, -0.14, 0.22]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.025, 12]} />
            <meshStandardMaterial color="#333" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
        {/* Roues arrière */}
        {[-0.12, 0.12].map((x, i) => (
          <mesh key={i} position={[x, -0.14, -0.13]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.025, 12]} />
            <meshStandardMaterial color="#333" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}

        {/* Contenu du panier — quelques produits */}
        <mesh position={[-0.06, 0.14, 0.02]}>
          <boxGeometry args={[0.1, 0.12, 0.08]} />
          <meshStandardMaterial color="#F97316" roughness={0.7} />
        </mesh>
        <mesh position={[0.07, 0.12, -0.02]}>
          <cylinderGeometry args={[0.04, 0.04, 0.11, 10]} />
          <meshStandardMaterial color="#EF4444" roughness={0.7} />
        </mesh>
      </group>
    </InteractiveObject>
  )
}

// ─────────────────────────────────────────────────────────────
//  OBJET 6 : LIVRE ALICE (étagère murale)
// ─────────────────────────────────────────────────────────────
export function Book() {
  return (
    <InteractiveObject panelId="book" position={[-4.2, 3.02, -4.92]} floatAmplitude={0} staticRotation={[0, 0, 0]}>
      <group rotation={[0, 0.12, 0]}>
        <mesh position={[0, 0, 0.065]} castShadow>
          <boxGeometry args={[0.25, 0.35, 0.018]} />
          <meshStandardMaterial color="#EC4899" roughness={0.7} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[0.23, 0.33, 0.11]} />
          <meshStandardMaterial color="#FAF7F0" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0, -0.065]}>
          <boxGeometry args={[0.25, 0.35, 0.018]} />
          <meshStandardMaterial color="#BE185D" roughness={0.7} />
        </mesh>
        <mesh position={[-0.132, 0, 0]}>
          <boxGeometry args={[0.018, 0.35, 0.145]} />
          <meshStandardMaterial color="#9D174D" roughness={0.6} />
        </mesh>
        <mesh position={[0.01, 0.04, 0.075]}>
          <planeGeometry args={[0.18, 0.055]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.5} emissive="#F59E0B" emissiveIntensity={0.12} />
        </mesh>
        <mesh position={[0.01, -0.055, 0.075]}>
          <circleGeometry args={[0.038, 16]} />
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
      screenRef.current.material.emissiveIntensity =
        0.45 + Math.sin(clock.elapsedTime * 1.4) * 0.07
    }
  })

  return (
    <InteractiveObject panelId="laptop" position={[1.5, 0.88, -4.1]} floatAmplitude={0} staticRotation={[0, 0, 0]}>
      <group>
        {/* Base clavier */}
        <mesh position={[0, -0.02, 0.1]} castShadow>
          <boxGeometry args={[0.68, 0.038, 0.46]} />
          <meshStandardMaterial color="#2D2D2D" roughness={0.4} metalness={0.6} />
        </mesh>
        {/* Pavé tactile */}
        <mesh position={[0, 0, 0.25]}>
          <boxGeometry args={[0.21, 0.003, 0.13]} />
          <meshStandardMaterial color="#3A3A3A" roughness={0.3} metalness={0.5} />
        </mesh>
        {/* Rangées de touches */}
        {[-0.11, -0.02, 0.07, 0.14].map((z, ri) =>
          [...Array(10)].map((_, ci) => (
            <mesh key={`${ri}-${ci}`} position={[-0.26 + ci * 0.058, 0.021, z]}>
              <boxGeometry args={[0.048, 0.007, 0.042]} />
              <meshStandardMaterial color="#1A1A1A" roughness={0.5} />
            </mesh>
          ))
        )}
        {/* Charnière */}
        <mesh position={[0, 0.018, -0.14]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.58, 12]} />
          <meshStandardMaterial color="#555" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Écran — ouvert ~110° */}
        <group position={[0, 0.018, -0.14]} rotation={[-1.1, 0, 0]}>
          <mesh position={[0, 0.21, 0]} castShadow>
            <boxGeometry args={[0.68, 0.43, 0.022]} />
            <meshStandardMaterial color="#2D2D2D" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh ref={screenRef} position={[0, 0.21, 0.012]}>
            <boxGeometry args={[0.61, 0.37, 0.004]} />
            <meshStandardMaterial
              color="#050510"
              emissive="#3B6FFF"
              emissiveIntensity={0.45}
              roughness={0.05}
            />
          </mesh>
          {/* Logo dos */}
          <mesh position={[0, 0.21, -0.012]}>
            <circleGeometry args={[0.038, 16]} />
            <meshStandardMaterial color="#ccc" metalness={0.6} roughness={0.3} emissive="#bbb" emissiveIntensity={0.15} />
          </mesh>
        </group>
      </group>
    </InteractiveObject>
  )
}