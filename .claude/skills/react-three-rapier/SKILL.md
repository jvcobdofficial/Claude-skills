---
name: react-three-rapier
description: Add real-time physics (rigid bodies, colliders, joints, forces, collision events) to React Three Fiber scenes with @react-three/rapier (github.com/pmndrs/react-three-rapier). Use for falling, stacking, bouncing or colliding objects, ragdolls, vehicles, character controllers, or physics-driven motion graphics in R3F.
---

# @react-three/rapier

Install: `npm i @react-three/rapier @react-three/fiber @react-three/drei three`

```jsx
import { Canvas } from "@react-three/fiber";
import { Physics, RigidBody, CuboidCollider } from "@react-three/rapier";
import { Suspense } from "react";

export default () => (
  <Canvas camera={{ position: [0, 4, 10] }}>
    <Suspense>
      <Physics gravity={[0, -9.81, 0]} debug={false}>
        <RigidBody colliders="ball" restitution={0.6} position={[0, 5, 0]}>
          <mesh><sphereGeometry /><meshStandardMaterial /></mesh>
        </RigidBody>
        <RigidBody type="fixed"><CuboidCollider args={[20, 0.5, 20]} position={[0, -0.5, 0]} /></RigidBody>
      </Physics>
    </Suspense>
    <ambientLight /><directionalLight position={[5, 8, 3]} />
  </Canvas>
);
```

## Key APIs
- `<RigidBody type="dynamic|fixed|kinematicPosition|kinematicVelocity" colliders="cuboid|ball|hull|trimesh|false">`
- Colliders: `CuboidCollider`, `BallCollider`, `CapsuleCollider`, `ConvexHullCollider`
- Control through a ref: `api.applyImpulse({x,y,z}, true)`, `setLinvel`, `setTranslation`, `setNextKinematicTranslation`
- Events: `onCollisionEnter`, `onIntersectionEnter` (with `sensor`)
- Joints: `useFixedJoint`, `useSphericalJoint`, `useRevoluteJoint`, `usePrismaticJoint`
- Many identical bodies: `<InstancedRigidBodies>`

## Deterministic video renders
Real-time physics is not frame-exact. For a rendered video, set `<Physics timeStep={1/30} paused>` and step it once per captured frame, or bake the transforms to JSON first and play them back as a pure function of t.
