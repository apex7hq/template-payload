"use client"
import { Media } from "@/payload-types"

import Image from "next/image"


type props = {
    darkModeLogo?: Media,
    lightModeLogo?: Media,
    className?: string

}

export default function DynamicLogo({ darkModeLogo, lightModeLogo, className }: props) {

    return (
        <div>
            {lightModeLogo?.url && <Image src={lightModeLogo.url as string} alt={lightModeLogo?.alt as string} fill className={className + " object-contain light:block hidden"} />}
            {darkModeLogo?.url && <Image src={darkModeLogo.url as string} alt={darkModeLogo.alt as string} fill className={className + " object-contain light:hidden dark:block"} />}
        </div>
    )
}