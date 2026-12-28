import * as THREE from
'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// SCENE
const scene = new THREE.Scene();

scene.background = new THREE.Color(0x05000d);

scene.fog = new THREE.FogExp2(0x090014, 0.025);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    38,
    innerWidth / innerHeight,
    0.1,
    100
);

camera.position.set(0, 1.2, 9);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
});

renderer.setSize(innerWidth, innerHeight);

renderer.setPixelRatio(
    Math.min(devicePixelRatio, 2)
);

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;

renderer.toneMappingExposure = 1.4;

document.getElementById("scene").appendChild(
    renderer.domElement
);

// LIGHTING
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

function addLight(color, intensity, x, y, z) {

    const light = new THREE.PointLight(
        color,
        intensity,
        15
    );

    light.position.set(x, y, z);

    scene.add(light);
}

addLight(0xff168c, 180, 0, 4, 3);
addLight(0xff0055, 120, -4, 1, 2);
addLight(0x55ff99, 70, 3, -1, 2);

// ROSE
const rose = new THREE.Group();

scene.add(rose);

rose.position.y = -1.1;

// MATERIALS
const colors = [
    0x8b003f,
    0xc40055,
    0xf00072,
    0xff338c,
    0xff75b4,
    0xffb0d2
];

// CUSTOM CURVED PETAL
function makePetal(width, length, color) {

    const geometry = new THREE.BufferGeometry();

    const vertices = [];
    const indices = [];

    const rows = 30;
    const columns = 20;

    for (let i = 0; i <= rows; i++) {

        const v = i / rows;

        for (let j = 0; j <= columns; j++) {

            const u = j / columns * 2 - 1;

            const shape =
                Math.pow(Math.sin(Math.PI * v), 0.65);

            const x = u * width * shape;

            const y = v * length;

            const z =
                0.32 * Math.sin(Math.PI * v)
                - 0.18 * u * u
                + 0.08 * Math.cos(u * Math.PI);

            vertices.push(x, y, z);
        }
    }

    for (let i = 0; i < rows; i++) {

        for (let j = 0; j < columns; j++) {

            const a = i * (columns + 1) + j;

            const b = a + columns + 1;

            indices.push(a, b, a + 1);

            indices.push(b, b + 1, a + 1);
        }
    }

    geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(vertices, 3)
    );

    geometry.setIndex(indices);

    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({

        color: color,

        side: THREE.DoubleSide,

        roughness: 0.28,

        metalness: 0.08,

        clearcoat: 1,

        clearcoatRoughness: 0.18,

        emissive: color,

        emissiveIntensity: 0.12
    });

    return new THREE.Mesh(geometry, material);
}

// PETAL LAYERS
const petals = [];

const layers = [
    { count: 11, radius: 0.65, width: 0.65, length: 1.15 },
    { count: 10, radius: 0.42, width: 0.48, length: 1.0 },
    { count: 9, radius: 0.23, width: 0.34, length: 0.8 },
    { count: 7, radius: 0.08, width: 0.24, length: 0.6 }
];

layers.forEach((layer, layerIndex) => {

    for (let i = 0; i < layer.count; i++) {

        const angle =
            (i / layer.count) * Math.PI * 2;

        const petal = makePetal(
            layer.width,
            layer.length,
            colors[(i + layerIndex * 2) % colors.length]
        );

        petal.position.set(
            Math.sin(angle) * layer.radius,
            2.0 + layerIndex * 0.06,
            Math.cos(angle) * layer.radius
        );

        petal.rotation.y = angle;

        petal.rotation.x =
            -0.2 + layerIndex * 0.17;

        rose.add(petal);

        petals.push({
            mesh: petal,
            original: petal.scale.clone(),
            delay: layerIndex * 0.4 + i * 0.03
        });
    }
});

// ROSE CENTER
const center = new THREE.Mesh(

    new THREE.SphereGeometry(0.24, 40, 40),

    new THREE.MeshPhysicalMaterial({

        color: 0xff155c,

        roughness: 0.22,

        emissive: 0x8b0033,

        emissiveIntensity: 0.5
    })
);

center.position.y = 2.12;

rose.add(center);

// STEM
const stem = new THREE.Mesh(

    new THREE.CylinderGeometry(
        0.045, 0.075, 2.5, 24
    ),

    new THREE.MeshStandardMaterial({

        color: 0x08752d,

        roughness: 0.55
    })
);

stem.position.y = 0.65;

rose.add(stem);

// LEAVES
function createLeaf(x, y, angle) {

    const leaf = new THREE.Mesh(

        new THREE.SphereGeometry(1, 32, 24),

        new THREE.MeshPhysicalMaterial({

            color: 0x13a84b,

            roughness: 0.32,

            metalness: 0.08
        })
    );

    leaf.scale.set(0.62, 0.13, 0.3);

    leaf.position.set(x, y, 0);

    leaf.rotation.z = angle;

    rose.add(leaf);
}

createLeaf(-0.35, 1.0, 0.45);

createLeaf(0.35, 0.55, -0.45);

// GLOWING PARTICLES
const particleCount = 1800;

const particleGeometry = new THREE.BufferGeometry();

const positions = [];

const particleSizes = [];

for (let i = 0; i < particleCount; i++) {

    positions.push(

        (Math.random() - 0.5) * 18,

        (Math.random() - 0.5) * 14,

        (Math.random() - 0.5) * 12

    );

    particleSizes.push(Math.random());
}

particleGeometry.setAttribute(

    'position',

    new THREE.Float32BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({

    color: 0xff72bd,

    size: 0.045,

    transparent: true,

    opacity: 0.85,

    blending: THREE.AdditiveBlending,

    depthWrite: false
});

const particles = new THREE.Points(

    particleGeometry,

    particleMaterial
);

scene.add(particles);

// BACKGROUND STARS
const starGeometry = new THREE.BufferGeometry();

const starPositions = [];

for (let i = 0; i < 2500; i++) {

    starPositions.push(

        (Math.random() - 0.5) * 35,

        (Math.random() - 0.5) * 25,

        -Math.random() * 18
    );
}

starGeometry.setAttribute(

    'position',

    new THREE.Float32BufferAttribute(
        starPositions,
        3
    )
);

const stars = new THREE.Points(

    starGeometry,

    new THREE.PointsMaterial({

        color: 0xffffff,

        size: 0.025,

        transparent: true,

        opacity: 0.8
    })
);

scene.add(stars);

// CAMERA ZOOM ILLUSION
let time = 0;

function animate() {

    requestAnimationFrame(animate);

    time += 0.008;

    // Dramatic camera movement

    const zoom =
        7.5 + Math.sin(time * 0.7) * 1.2;

    camera.position.z = zoom;

    camera.position.y =
        1.2 + Math.sin(time * 0.4) * 0.15;

    camera.lookAt(0, 1.1, 0);

    // Rose movement

    rose.rotation.y =
        Math.sin(time * 0.4) * 0.25;

    rose.rotation.x =
        Math.sin(time * 0.3) * 0.04;

    // Blooming illusion

    const bloom =
        1 + Math.sin(time * 1.4) * 0.055;

    petals.forEach((item) => {

        item.mesh.scale.set(

            bloom,

            bloom,

            bloom
        );
    });

    // Floating particles

    particles.rotation.y += 0.0007;

    particles.rotation.x =
        Math.sin(time * 0.2) * 0.001;

    stars.rotation.y += 0.00015;

    renderer.render(scene, camera);
}

animate();

// RESPONSIVE
window.addEventListener('resize', () => {

    camera.aspect = innerWidth / innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(innerWidth, innerHeight);
});

// LOVE MESSAGES
const messages = [

    "I Love You ❤️",

    "Forever Yours 💗",

    "You Are My Universe 🌌",

    "My Beautiful Rose 🌹",

    "Endless Love 💖"

];

let messageIndex = 0;

setInterval(() => {

    messageIndex =
        (messageIndex + 1) % messages.length;

    const text =
        document.getElementById('loveText');

    if (text) {

        text.style.opacity = 0;

        setTimeout(() => {

            text.textContent =
                messages[messageIndex];

            text.style.opacity = 1;

        }, 400);
    }

}, 3000);
