import { Suspense, type PropsWithChildren } from "react"
import { OrbitControls, Stars } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { createXRStore, XR, useXR } from "@react-three/xr"
import {
  Card,
  CardContent,
  CardFooter
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BoxIcon } from "lucide-react"

const store = createXRStore({
  depthSensing: true,
  hitTest: true
})

function Controls() {
  const { session } = useXR()
  if (session) return null
  
  return (
    <OrbitControls
      enablePan={false}
      minDistance={4}
      maxDistance={10}
      enableDamping
      dampingFactor={0.05}
      makeDefault
    />
  )
}

function Background() {
  const { session } = useXR()
  if (session) return null
  
  return (
    <Stars
      radius={100}
      depth={50}
      count={2000}
      factor={4}
      saturation={0}
      fade
      speed={1}
    />
  )
}

export function ARModelCard({ children }: PropsWithChildren) {
  return (
    <Card className="py-0 gap-0 overflow-hidden">
      {children}
    </Card>
  )
}

export function ARModelCardCanvas({ children }: PropsWithChildren) {
  return (
    <CardContent className="relative px-0">
      <Canvas
        shadows
        className="aspect-square max-h-svh bg-zinc-50 dark:bg-zinc-900/50"
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <XR store={store}>
          <Suspense fallback={null}>
            {children}
            <Controls />
            <Background />
          </Suspense>
        </XR>
      </Canvas>
      <Button
        variant="outline"
        size="icon"
        onClick={() => store.enterAR()}
        className="absolute right-4 bottom-4 z-10"
      >
        <BoxIcon className="size-4" />
      </Button>
    </CardContent>
  )
}

export function ARModelCardContent({ children }: PropsWithChildren) {
  return (
    <CardFooter>
      {children}
    </CardFooter>
  )
}