"use client"
import { ReactLenis, useLenis } from 'lenis/react'

export default function SmoothScroll({children}: any) {

  return (
    <ReactLenis root options={{
        lerp: 0.04
    }}>
      {children}
    </ReactLenis>
  )
}