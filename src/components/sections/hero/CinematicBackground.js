"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const CinematicBackground = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        const currentMount = mountRef.current;
        if (!currentMount) return;

        // Scene Setup
        const scene = new THREE.Scene();
        // Base environment: Exact Dark theme matching navbar 2 (0x0e0e29)

        scene.background = new THREE.Color(0x0e0e29);
        scene.fog = new THREE.Fog(0x0e0e29, 400, 800);

        // Camera Setup
        const camera = new THREE.PerspectiveCamera(
            60,
            currentMount.clientWidth / currentMount.clientHeight,
            1,
            2000
        );
        camera.position.z = 1000;

        // Renderer Setup
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); // alpha: true to ensure clean blending
        renderer.setPixelRatio(window.devicePixelRatio > 1 ? 2 : 1);

        const updateSize = () => {
            const width = window.innerWidth;
            const height = currentMount.parentElement ? currentMount.parentElement.clientHeight : window.innerHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        };
        updateSize();
        currentMount.appendChild(renderer.domElement);

        // Group to hold our particles and lines
        const group = new THREE.Group();
        scene.add(group);

        // Parameters
        const maxParticleCount = 400;
        const r = 1000; // Radius boundary

        // Data Arrays
        const particlesData = [];
        const particlePositions = new Float32Array(maxParticleCount * 3);

        for (let i = 0; i < maxParticleCount; i++) {
            const x = Math.random() * r - r / 2;
            const y = Math.random() * r - r / 2;
            const z = Math.random() * r - r / 2;

            particlePositions[i * 3] = x;
            particlePositions[i * 3 + 1] = y;
            particlePositions[i * 3 + 2] = z;

            particlesData.push({
                velocity: new THREE.Vector3(
                    -0.2 + Math.random() * 0.4,
                    -0.2 + Math.random() * 0.4,
                    -0.2 + Math.random() * 0.4
                ),
                numConnections: 0
            });
        }

        const pMaterial = new THREE.PointsMaterial({
            color: 0x00ffff, // Glowing Bright Cyan
            size: 6, // Increased size for vibrancy
            transparent: true,
            opacity: 1.0, // Full opacity base
            blending: THREE.AdditiveBlending, // Gives a glowing tech feel
        });

        const particles = new THREE.BufferGeometry();
        particles.setAttribute(
            "position",
            new THREE.BufferAttribute(particlePositions, 3)
        );
        const particleSystem = new THREE.Points(particles, pMaterial);
        group.add(particleSystem);

        // Lines Setup
        const maxLines = maxParticleCount * 5;
        const linePositions = new Float32Array(maxLines * 6);
        const lineColors = new Float32Array(maxLines * 6);

        const linesGeometry = new THREE.BufferGeometry();
        linesGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
        );
        linesGeometry.setAttribute(
            "color",
            new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage)
        );

        const linesMaterial = new THREE.LineBasicMaterial({
            vertexColors: true,
            transparent: true,
            opacity: 1.0, // Fully visible line opacity
            blending: THREE.AdditiveBlending, // Highlight the data connections better
        });

        const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
        group.add(linesMesh);

        // Brighter Teals and Blues for interpolating network connections
        const colorBlue = new THREE.Color(0x8bc3ff);
        const colorTeal = new THREE.Color(0x00ffff);

        // Tracking Interactive State
        let mouseX = 0;
        let mouseY = 0;
        let targetMouseX = 0;
        let targetMouseY = 0;
        let windowScrollY = 0;
        let targetScrollY = 0;

        const onMouseMove = (event) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        };

        const onScroll = () => {
            windowScrollY = window.scrollY;
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("scroll", onScroll, { passive: true });

        // Animation Loop
        let animationFrameId;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);

            // Smooth lerp for elegant interaction
            targetMouseX += (mouseX - targetMouseX) * 0.05;
            targetMouseY += (mouseY - targetMouseY) * 0.05;
            targetScrollY += (windowScrollY - targetScrollY) * 0.05;

            // Move the whole group forward to simulate the continuous journey, speed up on scroll
            group.position.z += 0.5 + targetScrollY * 0.005;

            // Simple parallax rotation & zoom based on mouse and scroll
            const time = Date.now() * 0.0001;
            group.rotation.y = targetMouseX * 0.15 + time * 0.2;
            group.rotation.x = -targetMouseY * 0.15 + time * 0.1;
            camera.position.z = 1000 - targetScrollY * 0.4;

            let vertexpos = 0;
            let colorpos = 0;
            let numConnected = 0;

            for (let i = 0; i < maxParticleCount; i++) {
                particlesData[i].numConnections = 0;
            }

            const mappedMouseX = targetMouseX * 600;
            const mappedMouseY = targetMouseY * 600;
            const repelRadius = 350;

            // Update particle positions
            for (let i = 0; i < maxParticleCount; i++) {
                const particleData = particlesData[i];

                // Advance positions
                particlePositions[i * 3] += particleData.velocity.x;
                particlePositions[i * 3 + 1] += particleData.velocity.y;
                particlePositions[i * 3 + 2] += particleData.velocity.z;

                // ANTIGRAVITY REPULSION
                const dx = particlePositions[i * 3] - mappedMouseX;
                const dy = particlePositions[i * 3 + 1] - mappedMouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < repelRadius && dist > 0) {
                    const force = (repelRadius - dist) / Math.max(repelRadius, 1);
                    particlePositions[i * 3] += (dx / dist) * force * 5;
                    particlePositions[i * 3 + 1] += (dy / dist) * force * 5;
                }

                // Bounce off boundaries to stay within the 'box'
                if (
                    particlePositions[i * 3 + 1] < -r / 2 ||
                    particlePositions[i * 3 + 1] > r / 2
                )
                    particleData.velocity.y = -particleData.velocity.y;

                if (particlePositions[i * 3] < -r / 2 || particlePositions[i * 3] > r / 2)
                    particleData.velocity.x = -particleData.velocity.x;

                if (
                    particlePositions[i * 3 + 2] < -r / 2 ||
                    particlePositions[i * 3 + 2] > r / 2
                )
                    particleData.velocity.z = -particleData.velocity.z;

                // Check connections limits
                if (particleData.numConnections >= 4) continue;

                // Connect to nearest neighbors
                for (let j = i + 1; j < maxParticleCount; j++) {
                    const particleDataB = particlesData[j];
                    if (particleDataB.numConnections >= 4) continue;

                    const dx = particlePositions[i * 3] - particlePositions[j * 3];
                    const dy = particlePositions[i * 3 + 1] - particlePositions[j * 3 + 1];
                    const dz = particlePositions[i * 3 + 2] - particlePositions[j * 3 + 2];
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    // If close enough, draw a line
                    if (dist < 180) { // Increased distance to render more visible connections
                        particleData.numConnections++;
                        particleDataB.numConnections++;

                        // Fade nicely but keep high base intensity
                        const intensity = Math.max(0.4, 1.0 - (dist / 180));

                        // Position A
                        linePositions[vertexpos++] = particlePositions[i * 3];
                        linePositions[vertexpos++] = particlePositions[i * 3 + 1];
                        linePositions[vertexpos++] = particlePositions[i * 3 + 2];

                        // Position B
                        linePositions[vertexpos++] = particlePositions[j * 3];
                        linePositions[vertexpos++] = particlePositions[j * 3 + 1];
                        linePositions[vertexpos++] = particlePositions[j * 3 + 2];

                        // Gradient color from Blue to Teal with intensity multiplier for high visibility
                        lineColors[colorpos++] = colorBlue.r * intensity * 1.5;
                        lineColors[colorpos++] = colorBlue.g * intensity * 1.5;
                        lineColors[colorpos++] = colorBlue.b * intensity * 1.5;

                        lineColors[colorpos++] = colorTeal.r * intensity * 1.5;
                        lineColors[colorpos++] = colorTeal.g * intensity * 1.5;
                        lineColors[colorpos++] = colorTeal.b * intensity * 1.5;

                        numConnected++;
                    }
                }
            }

            linesMesh.geometry.setDrawRange(0, numConnected * 2);
            linesMesh.geometry.attributes.position.needsUpdate = true;
            linesMesh.geometry.attributes.color.needsUpdate = true;
            particleSystem.geometry.attributes.position.needsUpdate = true;

            // Create a pseudo-infinite loop by resetting z if group passes camera
            if (group.position.z > 500) {
                group.position.z -= 1000;
            }

            renderer.render(scene, camera);
        };

        animate();

        // Handle Resize
        const handleResize = () => {
            if (!currentMount) return;
            updateSize();
        };

        window.addEventListener("resize", handleResize);

        // Cleanup
        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(animationFrameId);
            if (currentMount) {
                currentMount.removeChild(renderer.domElement);
            }
            // Dispose geometry and materials
            particles.dispose();
            pMaterial.dispose();
            linesGeometry.dispose();
            linesMaterial.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: -2,
                overflow: "hidden",
                pointerEvents: "none",
            }}
        />
    );
};

export default CinematicBackground;
