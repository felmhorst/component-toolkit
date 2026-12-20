'use client';
import React, { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { Color, type ColorRepresentation } from 'three';
import { paperFragmentShader, paperVertexShader } from './paperShader';

export interface PaperPlaneProps {
    paperColor?: ColorRepresentation;
    stainColor?: ColorRepresentation;
}

export const PaperPlane: React.FC<PaperPlaneProps> = ({ paperColor = '#FFFCF6', stainColor = '#E6DFD1' }) => {
    const viewport = useThree((state) => state.viewport);

    const uniforms = useMemo(() => ({
        uPaperColor: { value: new Color(paperColor) },
        uStainColor: { value: new Color(stainColor) },
        uAspect: { value: 1 },
    }), [paperColor, stainColor]);
    uniforms.uAspect.value = viewport.width / viewport.height;

    return (
        <mesh scale={[viewport.width, viewport.height, 1]}>
            <planeGeometry args={[1, 1]} />
            <shaderMaterial
                vertexShader={paperVertexShader}
                fragmentShader={paperFragmentShader}
                uniforms={uniforms}
            />
        </mesh>
    );
};