import * as THREE from
'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080010);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 1.2, 8);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.outputColorSpace = THREE.SRGBColorSpace;

document.getElementById("scene").appendChild(
    renderer.domElement
);

// LIGHTS
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const pinkLight = new THREE.PointLight(
    0xff1493, 100, 10
);

pinkLight.position.set(0, 3, 3);
scene.add(pinkLight);

const greenLight = new THREE.PointLight(
    0x00ff66, 40, 8
);

greenLight.position.set(2, 0, 2);
scene.add(greenLight);

// ROSE GROUP
const rose = new THREE.Group();
scene.add(rose);

// PETAL GEOMETRY
function createPetal(width, length) {

    const vertices = [];
    const indices = [];

    const rows = 20;
    const cols = 12;

    for (let i = 0; i <= rows; i++) {

        const t = i / rows;

        const w = Math.pow(
            Math.sin(Math.PI * t),
            0.7
        ) * width;

        for (let j = 0; j <= cols; j++) {

            const u = (j / cols - 0.5) * 2;

            vertices.push(
                u * w,
                t * length,
                0.18 * Math.sin(Math.PI * t)
                + 0.12 * u * u
            );
        }
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {

            const a = i * (cols + 1) + j;
            const b = a + cols + 1;

            indices.push(a, b, a + 1);
            indices.push(b, b + 1, a + 1);
        }
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3)
    );

    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return geometry;
}

// PETALS
const petalColors = [
    0xff006e,
    0xff1493,
    0xff3388,
    0xe60073,
    0xff69b4
];

const petals = [];

for (let layer = 0; layer < 4; layer++) {

    const count = 8 + layer * 2;

    for (let i = 0; i < count; i++) {

        const angle =
            (i / count) * Math.PI * 2
            + layer * 0.35;

        const petal = new THREE.Mesh(
            createPetal(
                0.45 - layer * 0.07,
                0.9 - layer * 0.12
            ),
            new THREE.MeshStandardMaterial({
                color: petalColors[
                    (i + layer) % petalColors.length
                ],
                side: THREE.DoubleSide,
                roughness: 0.38,
                metalness: 0.12,
                emissive: 0x330011
            })
        );

        petal.position.set(
            Math.sin(angle) * 0.12,
            2 + layer * 0.05,
            Math.cos(angle) * 0.12
        );

        petal.rotation.y = angle;
        petal.rotation.x = -0.15 + layer * 0.08;

        rose.add(petal);
        petals.push(petal);
    }
}

// ROSE CENTER
const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 24, 24),
    new THREE.MeshStandardMaterial({
        color: 0xff1744,
        emissive: 0x990022,
        roughness: 0.3
    })
);

center.position.y = 2.15;
rose.add(center);

// STEM
const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(
        0.045, 0.065, 2.5, 16
    ),
    new THREE.MeshStandardMaterial({
        color: 0x16852b,
        roughness: 0.7
    })
);

stem.position.y = 0.65;
rose.add(stem);

// LEAVES
function createLeaf(x, y, angle) {

    const leaf = new THREE.Mesh(
        new THREE.SphereGeometry(
            1, 24, 16
        ),
        new THREE.MeshStandardMaterial({
            color: 0x16b34b,
            side: THREE.DoubleSide
        })
    );

    leaf.scale.set(0.5, 0.13, 0.22);

    leaf.position.set(x, y, 0);
    leaf.rotation.z = angle;

    rose.add(leaf);
}

createLeaf(-0.35, 0.9, 0.5);
createLeaf(0.35, 1.2, -0.5);

// ROSE POSITION
rose.position.y = -1.4;

// STARS
const starGeometry = new THREE.BufferGeometry();

const starPositions = [];

for (let i = 0; i < 1200; i++) {

    starPositions.push(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 12
    );
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
        starPositions, 3
    )
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xffb6e6,
        size: 0.035
    })
);

scene.add(stars);

// ANIMATION
let time = 0;

function animate() {

    requestAnimationFrame(animate);

    time += 0.01;

    rose.rotation.y += 0.004;

    rose.position.y =
        -1.4 + Math.sin(time) * 0.04;

    const bloom = 0.9 + 
        (Math.sin(time * 1.5) + 1) * 0.08;

    petals.forEach(petal => {
        petal.scale.set(
            bloom,
            bloom,
            bloom
        );
    });

    stars.rotation.y += 0.0003;

    renderer.render(scene, camera);
}

animate();

// RESPONSIVE SCREEN
window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// LOVE MESSAGES
const messages = [
    "I Love You ❤️",
    "Te Amo 💗",
    "Je t'aime 🌹",
    "Ich Liebe Dich 💖",
    "मैं तुमसे प्यार करता हूँ ❤️",
    "Forever Yours 💕"
];

let messageIndex = 0;

setInterval(() => {

    messageIndex =
        (messageIndex + 1) % messages.length;

    document.getElementById("loveText")
        .textContent = messages[messageIndex];

}, 2500);
