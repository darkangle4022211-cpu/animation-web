/**
 * ASTC Biometric Hologram Inauguration Engine
 * - Interactive 3D Holographic Parallax & Particle Field Background
 * - Seamless Zero-Delay Dual-Video Player
 * - Automatic Redirection to ASTC Portal
 */

document.addEventListener('DOMContentLoaded', () => {
    // Target Redirect URL
    const TARGET_URL = 'https://astc.ptut.edu.pk';

    // DOM Elements
    const inaugurationUI = document.getElementById('inauguration-ui');
    const hologramStage = document.getElementById('hologram-stage');
    const inaugurateBtn = document.getElementById('inaugurate-btn');
    const handInteractionArea = document.getElementById('hand-interaction-area');
    const authStatus = document.getElementById('auth-status');
    const videoContainer = document.getElementById('video-container');
    const logoVideo = document.getElementById('logo-video');
    const introVideo = document.getElementById('intro-video');
    const skipBtn = document.getElementById('skip-btn');
    const redirectOverlay = document.getElementById('redirect-overlay');

    let scene, camera, renderer, gridPlane, particlesGroup;
    let isTransitioning = false;
    let mouseX = 0, mouseY = 0;

    // Track mouse for 3D holographic tilt
    document.addEventListener('mousemove', (e) => {
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        mouseX = (e.clientX - windowHalfX) / windowHalfX;
        mouseY = (e.clientY - windowHalfY) / windowHalfY;

        if (hologramStage && !isTransitioning) {
            const rotY = mouseX * 15; // deg
            const rotX = -mouseY * 15; // deg
            hologramStage.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
        }
    });

    // -------------------------------------------------------------
    // 1. THREE.JS CYBER GRID & PARTICLE FIELD BACKGROUND
    // -------------------------------------------------------------
    function initBackgroundScene() {
        const container = document.getElementById('canvas-container');
        if (!container) return;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(0, 5, 12);
        camera.lookAt(0, 0, 0);

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Cyber Grid Floor (Wave Motion)
        const gridGeo = new THREE.PlaneGeometry(30, 30, 40, 40);
        const gridMat = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });

        gridPlane = new THREE.Mesh(gridGeo, gridMat);
        gridPlane.rotation.x = -Math.PI / 2.3;
        gridPlane.position.y = -3;
        scene.add(gridPlane);

        // Orbiting Hologram Particles
        particlesGroup = new THREE.Group();
        const particleCount = 200;
        const particleGeo = new THREE.BufferGeometry();
        const particlePositions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            particlePositions[i] = (Math.random() - 0.5) * 20;
            particlePositions[i + 1] = (Math.random() - 0.5) * 12;
            particlePositions[i + 2] = (Math.random() - 0.5) * 20;
        }

        particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        const particleMat = new THREE.PointsMaterial({
            color: 0x00ffff,
            size: 0.08,
            transparent: true,
            opacity: 0.7
        });

        const particles = new THREE.Points(particleGeo, particleMat);
        particlesGroup.add(particles);
        scene.add(particlesGroup);

        // Animation Loop
        const clock = new THREE.Clock();
        function animate() {
            requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            // Wave motion on grid vertices
            const pos = gridGeo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const u = pos.getX(i);
                const v = pos.getY(i);
                const z = Math.sin(u * 0.5 + t * 2) * 0.3 + Math.cos(v * 0.5 + t * 1.5) * 0.3;
                pos.setZ(i, z);
            }
            pos.needsUpdate = true;

            if (particlesGroup) {
                particlesGroup.rotation.y = t * 0.08;
            }

            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // -------------------------------------------------------------
    // 2. PRELOAD & WARM UP VIDEO PIPELINES
    // -------------------------------------------------------------
    function preloadVideos() {
        logoVideo.load();
        introVideo.load();
    }

    // -------------------------------------------------------------
    // 3. ZERO-DELAY VIDEO ENGINE EXECUTION
    // -------------------------------------------------------------
    function startInaugurationSequence() {
        if (isTransitioning) return;
        isTransitioning = true;

        // Update Auth Status text
        if (authStatus) {
            authStatus.style.borderColor = '#00ffff';
            authStatus.style.background = 'rgba(0, 255, 255, 0.2)';
            authStatus.innerHTML = '<span class="auth-text" style="color: #66ffff;">ACCESS GRANTED • INAUGURATING</span>';
        }

        // Request Fullscreen for Stage Ceremony (if available)
        try {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen().catch(() => {});
            }
        } catch (e) {}

        // Scale animation on stage
        if (hologramStage) {
            hologramStage.style.transform = 'scale(1.1)';
            hologramStage.style.transition = 'transform 0.4s ease';
        }

        setTimeout(() => {
            inaugurationUI.classList.add('fade-out');

            // Warm up and unlock introVideo in browser media engine
            introVideo.play().then(() => {
                introVideo.pause();
                introVideo.currentTime = 0;
            }).catch(err => console.log('Intro video pre-decode buffer ready:', err));

            // Start logoVideo immediately
            logoVideo.currentTime = 0;
            const playPromise = logoVideo.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    setTimeout(() => {
                        videoContainer.classList.remove('hidden');
                    }, 300);
                }).catch(err => {
                    console.warn('Browser video play interaction required:', err);
                    videoContainer.classList.remove('hidden');
                    logoVideo.play();
                });
            } else {
                videoContainer.classList.remove('hidden');
            }
        }, 400);
    }

    // -------------------------------------------------------------
    // 4. SEAMLESS ZERO-DELAY TRANSITION: LOGO.MP4 -> INTRO.MP4
    // -------------------------------------------------------------
    logoVideo.addEventListener('ended', () => {
        switchToIntroVideo();
    });

    logoVideo.addEventListener('timeupdate', () => {
        if (logoVideo.duration > 0 && (logoVideo.duration - logoVideo.currentTime) < 0.15) {
            if (!videoContainer.classList.contains('playing-intro')) {
                switchToIntroVideo();
            }
        }
    });

    function switchToIntroVideo() {
        if (videoContainer.classList.contains('playing-intro')) return;
        
        videoContainer.classList.add('playing-intro');
        introVideo.play();
        
        setTimeout(() => {
            logoVideo.pause();
        }, 100);
    }

    // -------------------------------------------------------------
    // 5. INTRO.MP4 END -> AUTOMATIC REDIRECT TO ASTC PORTAL
    // -------------------------------------------------------------
    introVideo.addEventListener('ended', () => {
        triggerPortalRedirect();
    });

    function triggerPortalRedirect() {
        videoContainer.style.opacity = '0';
        redirectOverlay.classList.remove('hidden');
        
        setTimeout(() => {
            window.location.href = TARGET_URL;
        }, 800);
    }

    // -------------------------------------------------------------
    // 6. EVENT LISTENERS
    // -------------------------------------------------------------
    handInteractionArea.addEventListener('click', startInaugurationSequence);
    inaugurateBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        startInaugurationSequence();
    });

    skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerPortalRedirect();
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'Enter') {
            startInaugurationSequence();
        } else if (e.code === 'Escape') {
            triggerPortalRedirect();
        }
    });

    // Initialize Background & Preload
    initBackgroundScene();
    preloadVideos();
});
