"use client";

import React from 'react';
import {Canvas} from "@react-three/fiber";
import {PaperPlane, type PaperPlaneProps} from "./PaperPlane";
import styles from "./PaperBackground.module.css";

type PaperBackgroundProps = React.ComponentProps<'div'> & PaperPlaneProps;

export const PaperBackground: React.FC<PaperBackgroundProps> = ({ paperColor, stainColor, className = "", ...props }) => {

    return (
        <div
            {...props}
            className={`${styles.container} ${className}`}>
            <Canvas style={{position: "absolute", inset: 0}}>
                <PaperPlane
                    paperColor={paperColor}
                    stainColor={stainColor}/>
            </Canvas>
        </div>
    );
}