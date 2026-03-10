"use client"

import { MeshGradient } from "@paper-design/shaders-react"

export function AppBackground() {
    return (
        <div className="fixed inset-0 -z-10 w-full h-full overflow-hidden bg-black">
            <MeshGradient
                className="w-full h-full opacity-60"
                colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
                speed={0.5}
            />
            {/* Optional subtle lighting overlays */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-zinc-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
            </div>
        </div>
    )
}
