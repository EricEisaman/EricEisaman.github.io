// data/links.js
// ========================================
// DASHKEY LINKS CONFIGURATION
// ========================================

/* 
EXAMPLE FOR ITEMS:
{
    name: "GitHub",
    url: "https://github.com",
    icon: "simpleicons-github",  // simpleicons-name, lucide-name, auto, or direct URL
    iconmode: "mono",            // optional - mono, black, invert, color (default)
    keywords: ["git", "code", "repository"]
}

EXAMPLE FOR CATEGORIES:
{
    name: "Category Name",
    collapsible: true,           // optional - allows collapsing (default: false)
    collapsed: false,            // optional - initial state (default: false)
    items: [ ... ]
}
*/

const DASHKEY_LINKS = {
    categories: [
        // ========================================
        // Artificial Intelligence
        // ========================================
        {
            name: "AI",
            collapsible: true,        // Can be collapsed
            collapsed: false,          // Starts expanded
            mobileCollapsed: true,    // Mobile
            items: [
                {
                    name: "ChatGPT",
                    url: "https://chatgpt.com/",
                    icon: "auto",
                    keywords: ["openai", "gpt", "chat"]
                },
                {
                    name: "Gemini",
                    url: "https://gemini.google.com/",
                    icon: "auto",
                    iconmode: "mono",
                    keywords: ["google", "ai", "bard"]
                },
                {
                    name: "Perplexity",
                    url: "https://www.perplexity.ai/",
                    icon: "auto",
                    iconmode: "black",
                    keywords: ["search", "ai", "research"]
                },
                {
                    name: "DeepSeek",
                    url: "https://chat.deepseek.com/",
                    icon: "auto",
                    iconmode: "mono",
                    keywords: ["deepseek", "chat", "ai"]
                },
                {
                    name: "Grok",
                    url: "https://grok.com/",
                    icon: "auto",
                    iconmode: "black",
                    keywords: ["xai", "elon", "musk", "ai"]
                }
            ]
        },
        
        // ========================================
        // Finance
        // ========================================
        {
            name: "Finance",
            collapsible: true,        // Can be collapsed
            collapsed: false,         
            mobileCollapsed: false,    // Mobile
            items: [
                {
                    name: "U.S. Stocks Dashboard",
                    url: "https://ericeisaman.github.io/market_dashboard/",
                    icon: "https://ericeisaman.github.io/market_dashboard/favicon.ico",
                    iconmode: "mono",
                    keywords: ["stocks", "finance", "investing"]
                }
            ]
        },
        
        // ========================================
        // Useful Tools
        // ========================================
        {
            name: "Tools",
            collapsible: true,        // Can be collapsed
            collapsed: true,          // Starts expanded
            items: [
                {
                    name: "Gmail",
                    url: "https://mail.google.com/",
                    icon: "simpleicons-gmail",
                    iconmode: "mono",
                    keywords: ["email", "google", "mail"]
                },
                {
                    name: "Google Drive",
                    url: "https://drive.google.com/",
                    icon: "simpleicons-googledrive",
                    iconmode: "mono",
                    keywords: ["cloud", "storage", "files"]
                },
                {
                    name: "Google Docs",
                    url: "https://docs.google.com/document/",
                    icon: "simpleicons-googledocs",
                    iconmode: "mono",
                    keywords: ["documents", "writing", "google"]
                },
                {
                    name: "PDF Tools",
                    url: "https://tools.pdf24.org/",
                    icon: "lucide-file-text",
                    keywords: ["pdf", "editor", "convert"]
                },
                {
                    name: "Fast Speed Test",
                    url: "https://fast.com/",
                    icon: "auto",
                    iconmode: "black",
                    keywords: ["internet", "speed", "netflix"]
                }
            ]
        },
        
        // ========================================
        // Example Sites
        // ========================================
        {
            name: "Examples",
            collapsible: false,       // Cannot be collapsed (no arrow)
            items: [
                {
                    name: "GitHub",
                    url: "https://github.com",
                    icon: "simpleicons-github",
                    iconmode: "black",
                    keywords: ["git", "code", "repository"]
                },
                {
                    name: "YouTube",
                    url: "https://youtube.com",
                    icon: "simpleicons-youtube",
                    iconmode: "mono",
                    keywords: ["video", "streaming", "watch"]
                },
                {
                    name: "Reddit",
                    url: "https://reddit.com",
                    icon: "auto",
                    iconmode: "mono",
                    keywords: ["forum", "community", "discussion"]
                },
                {
                    name: "Secret Example",
                    url: "https://secret.example",
                    icon: "lock",
                    secret: true,
                    keywords: ["hidden", "private", "secret"]
                }
            ]
        },
        {
            name: "Platforms & Labs",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "SCS",
                    url: "https://ericeisaman.github.io/scs/?app=home",
                    icon: "auto",
                    keywords: ["scs", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "FX Lab",
                    url: "https://ericeisaman.github.io/fx-lab/",
                    icon: "auto",
                    keywords: ["fx", "lab", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Cloud Lab",
                    url: "https://ericeisaman.github.io/cloud-lab/",
                    icon: "auto",
                    keywords: ["cloud", "lab", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "WasmDroid",
                    url: "https://ericeisaman.github.io/wasmdroid/",
                    icon: "auto",
                    keywords: ["wasmdroid", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Patina",
                    url: "https://ericeisaman.github.io/patina/",
                    icon: "auto",
                    keywords: ["patina", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Earth Online",
                    url: "https://ericeisaman.github.io/earthonline/",
                    icon: "auto",
                    keywords: ["earthonline", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Three Live",
                    url: "https://ericeisaman.github.io/three-live/",
                    icon: "auto",
                    keywords: ["three", "live", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "SigmaGPU Academy",
                    url: "https://ericeisaman.github.io/sigma-gpu-academy/",
                    icon: "auto",
                    keywords: ["online", "sigma", "wgsl", "editor", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "JupyterLite",
                    url: "https://ericeisaman.github.io/jupyterlite/",
                    icon: "auto",
                    keywords: ["jupyterlite", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Data Science",
                    url: "https://ericeisaman.github.io/data-science/",
                    icon: "auto",
                    keywords: ["data", "science", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Tools",
                    url: "https://ericeisaman.github.io/tools/",
                    icon: "auto",
                    keywords: ["tools", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "AI Playground",
                    url: "https://ericeisaman.github.io/ai/",
                    icon: "auto",
                    keywords: ["ai", "platforms", "labs", "pages", "github", "mysite"]
                },
                {
                    name: "Pair",
                    url: "https://ericeisaman.github.io/pair/",
                    icon: "auto",
                    keywords: ["pair", "platforms", "labs", "pages", "github", "mysite"]
                },
            ]
        },
        {
            name: "Games & Play",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "ARRAS for SIGMAS",
                    url: "https://arras-for-sigmas.onrender.com/",
                    icon: "auto",
                    keywords: ["arras", "sigmas", "games", "play", "pages", "render", "mysite"]
                },
                {
                    name: "Storm Passage",
                    url: "https://ericeisaman.github.io/storm-passage/",
                    icon: "auto",
                    keywords: ["storm", "passage", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "Race",
                    url: "https://ericeisaman.github.io/race/",
                    icon: "auto",
                    keywords: ["race", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "GTA6 Boxy",
                    url: "https://ericeisaman.github.io/gta6-boxy/",
                    icon: "auto",
                    keywords: ["gta6", "boxy", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "Babylon Game Starter",
                    url: "https://ericeisaman.github.io/babylon-game-starter/",
                    icon: "auto",
                    keywords: ["babylon", "game", "starter", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "N-Gon",
                    url: "https://ericeisaman.github.io/n-gon/",
                    icon: "auto",
                    keywords: ["n", "gon", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "8bitworkshop",
                    url: "https://ericeisaman.github.io/8bitworkshop/",
                    icon: "auto",
                    keywords: ["8bitworkshop", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "Splat Walk",
                    url: "https://ericeisaman.github.io/splat-walk/",
                    icon: "auto",
                    keywords: ["splat", "walk", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "TDC",
                    url: "https://ericeisaman.github.io/tdc/",
                    icon: "auto",
                    keywords: ["tdc", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "Pals",
                    url: "https://ericeisaman.github.io/pals/",
                    icon: "auto",
                    keywords: ["pals", "games", "play", "pages", "github", "mysite"]
                },
                {
                    name: "VIPER",
                    url: "https://matchgod.onrender.com/demo/viper",
                    icon: "auto",
                    keywords: ["viper", "games", "multiplayer", "render", "matchgod", "mysite"]
                },
                {
                    name: "Wave Ride",
                    url: "https://ericeisaman.github.io/wave-ride",
                    icon: "auto",
                    keywords: ["wave", "surf", "ocean", "game", "dolphins", "mysite"]
                },
            ]
        },
        {
            name: "Worlds & Cities",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "Wonderworld",
                    url: "https://ericeisaman.github.io/wonderworld/",
                    icon: "auto",
                    keywords: ["wonderworld", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Miplands",
                    url: "https://ericeisaman.github.io/miplands/",
                    icon: "auto",
                    keywords: ["miplands", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "One File Worlds",
                    url: "https://ericeisaman.github.io/onefile-worlds/",
                    icon: "auto",
                    keywords: ["onefile", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Gen City Auto",
                    url: "https://ericeisaman.github.io/gen-city-auto/",
                    icon: "auto",
                    keywords: ["gen", "city", "auto", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Cyber Web City",
                    url: "https://ericeisaman.github.io/cyber-web-city/",
                    icon: "auto",
                    keywords: ["cyber", "web", "city", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Cyberpunk Procedural Buildings",
                    url: "https://ericeisaman.github.io/CyberPunkProceduralBuildingsThreeJS/",
                    icon: "auto",
                    keywords: ["cyberpunkproceduralbuildingsthreejs", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Slop New York",
                    url: "https://ericeisaman.github.io/slop-newyork/",
                    icon: "auto",
                    keywords: ["slop", "newyork", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Sky Islands",
                    url: "https://ericeisaman.github.io/sky-islands/",
                    icon: "auto",
                    keywords: ["sky", "islands", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Atlantis",
                    url: "https://ericeisaman.github.io/atlantis/",
                    icon: "auto",
                    keywords: ["atlantis", "worlds", "cities", "pages", "github", "mysite"]
                },
                {
                    name: "Tailfin",
                    url: "https://ericeisaman.github.io/tailfin/",
                    icon: "auto",
                    keywords: ["tailfin", "worlds", "cities", "pages", "github", "mysite"]
                },
            ]
        },
        {
            name: "Water & Ocean",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "Open Water",
                    url: "https://ericeisaman.github.io/open-water/",
                    icon: "auto",
                    keywords: ["open", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Open Water WebGPU",
                    url: "https://ericeisaman.github.io/open-water-webgpu/",
                    icon: "auto",
                    keywords: ["open", "water", "webgpu", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Ultra Water",
                    url: "https://ericeisaman.github.io/Ultra-Water/",
                    icon: "auto",
                    keywords: ["ultra", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Web Ocean",
                    url: "https://ericeisaman.github.io/web-ocean/",
                    icon: "auto",
                    keywords: ["web", "ocean", "water", "pages", "github", "mysite"]
                },
                {
                    name: "Ocean Elements",
                    url: "https://ericeisaman.github.io/ocean-elements/",
                    icon: "auto",
                    keywords: ["ocean", "elements", "water", "pages", "github", "mysite"]
                },
                {
                    name: "Water Surface Breaking",
                    url: "https://ericeisaman.github.io/water-surface-breaking/",
                    icon: "auto",
                    keywords: ["water", "surface", "breaking", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "WebGL Ocean",
                    url: "https://ericeisaman.github.io/webgl-ocean/",
                    icon: "auto",
                    keywords: ["webgl", "ocean", "water", "pages", "github", "mysite"]
                },
                {
                    name: "Water Graphics",
                    url: "https://ericeisaman.github.io/water-graphics/",
                    icon: "auto",
                    keywords: ["water", "graphics", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Clearwater",
                    url: "https://ericeisaman.github.io/clearwater/",
                    icon: "auto",
                    keywords: ["clearwater", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Bottle Sea",
                    url: "https://ericeisaman.github.io/bottle-sea/",
                    icon: "auto",
                    keywords: ["bottle", "sea", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Lantern Shallows",
                    url: "https://ericeisaman.github.io/lantern-shallows/",
                    icon: "auto",
                    keywords: ["lantern", "shallows", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Neural Spec Ocean",
                    url: "https://ericeisaman.github.io/NeuralSpecOcean/",
                    icon: "auto",
                    keywords: ["neuralspecocean", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Petalwake",
                    url: "https://ericeisaman.github.io/petalwake/",
                    icon: "auto",
                    keywords: ["petalwake", "water", "ocean", "pages", "github", "mysite"]
                },
                {
                    name: "Lake",
                    url: "https://ericeisaman.github.io/lake/",
                    icon: "auto",
                    keywords: ["lake", "water", "boat", "pages", "github", "mysite"]
                },
                {
                    name: "Sigma Water",
                    url: "https://ericeisaman.github.io/sigma-water/",
                    icon: "auto",
                    keywords: ["lake", "water", "boat", "pages", "github", "sigma", "mysite"]
                },
                {
                    name: "Eagle",
                    url: "https://ericeisaman.github.io/eagle/",
                    icon: "auto",
                    keywords: ["canal", "water", "eagle", "pages", "github", "mysite"]
                },
                {
                    name: "Any Water",
                    url: "https://ericeisaman.github.io/anywater/",
                    icon: "auto",
                    keywords: ["ocean", "water", "orcas", "pages", "github", "mysite"]
                },
            ]
        },
        {
            name: "Space & Earth",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "Galaxy V2",
                    url: "https://ericeisaman.github.io/GalaxyV2/",
                    icon: "auto",
                    keywords: ["galaxyv2", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Milky Way",
                    url: "https://ericeisaman.github.io/Milky-Way/",
                    icon: "auto",
                    keywords: ["milky", "way", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Galaxy Simulation",
                    url: "https://ericeisaman.github.io/Galaxy_Simulation/",
                    icon: "auto",
                    keywords: ["galaxy", "simulation", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Galaxy Explorer",
                    url: "https://ericeisaman.github.io/galaxy-explorer/",
                    icon: "auto",
                    keywords: ["galaxy", "explorer", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Solar Wanderer",
                    url: "https://ericeisaman.github.io/Solar-Wanderer/",
                    icon: "auto",
                    keywords: ["solar", "wanderer", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Earth Moon Solar",
                    url: "https://ericeisaman.github.io/earth-moon-solar/",
                    icon: "auto",
                    keywords: ["earth", "moon", "solar", "space", "pages", "github", "mysite"]
                },
                {
                    name: "Earth",
                    url: "https://ericeisaman.github.io/earth/",
                    icon: "auto",
                    keywords: ["earth", "space", "pages", "github", "mysite"]
                },
                {
                    name: "Maps",
                    url: "https://ericeisaman.github.io/maps/",
                    icon: "auto",
                    keywords: ["maps", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Solar System Three.js",
                    url: "https://ericeisaman.github.io/solar-system-threejs/",
                    icon: "auto",
                    keywords: ["solar", "system", "threejs", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Kosmos 3D",
                    url: "https://ericeisaman.github.io/kosmos-3d/",
                    icon: "auto",
                    keywords: ["kosmos", "3d", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Weather",
                    url: "https://ericeisaman.github.io/weather/",
                    icon: "auto",
                    keywords: ["weather", "space", "earth", "pages", "github", "mysite"]
                },
                {
                    name: "Napali",
                    url: "https://ericeisaman.github.io/napali/",
                    icon: "auto",
                    keywords: ["napali", "space", "earth", "pages", "github", "mysite"]
                },
            ]
        },
        {
            name: "Graphics & Shaders",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "GLSL Studies",
                    url: "https://ericeisaman.github.io/glsl-studies/",
                    icon: "auto",
                    keywords: ["glsl", "studies", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "Houdini Blender WebGPU",
                    url: "https://ericeisaman.github.io/houdini-blender-webgpu/",
                    icon: "auto",
                    keywords: ["houdini", "blender", "webgpu", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "RedGPU",
                    url: "https://ericeisaman.github.io/RedGPU/",
                    icon: "auto",
                    keywords: ["redgpu", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "Baked Voxel Lighting",
                    url: "https://ericeisaman.github.io/BakedVoxelLighting/",
                    icon: "auto",
                    keywords: ["bakedvoxellighting", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "Procedural Terrains",
                    url: "https://ericeisaman.github.io/ProceduralTerrains/",
                    icon: "auto",
                    keywords: ["proceduralterrains", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "MuTracer",
                    url: "https://ericeisaman.github.io/mutracer/",
                    icon: "auto",
                    keywords: ["mutracer", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "Three.js Nanites",
                    url: "https://ericeisaman.github.io/threejs-nanites/",
                    icon: "auto",
                    keywords: ["threejs", "nanites", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "OpenVDB",
                    url: "https://ericeisaman.github.io/openvdb/",
                    icon: "auto",
                    keywords: ["openvdb", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "Radiance",
                    url: "https://ericeisaman.github.io/radiance/",
                    icon: "auto",
                    keywords: ["radiance", "graphics", "shaders", "pages", "github", "lighting", "2d", "mysite"]
                },
                {
                    name: "SIGMA DRIP",
                    url: "https://ericeisaman.github.io/sigma-drip/",
                    icon: "auto",
                    keywords: ["sigma", "graphics", "shaders", "pages", "github", "mysite"]
                },
                {
                    name: "Sirfizx Graphics",
                    url: "https://ericeisaman.github.io/sirfizx-graphics/",
                    icon: "auto",
                    keywords: ["sirfizx", "graphics", "shaders", "pages", "github", "mysite"]
                },
            ]
        },
        {
            name: "Learn & Classroom",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "JS9",
                    url: "https://ericeisaman.github.io/js9/",
                    icon: "auto",
                    keywords: ["js9", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "Mission HQ",
                    url: "https://ericeisaman.github.io/mission-hq/",
                    icon: "auto",
                    keywords: ["mission", "hq", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "NSO JS9 SUPERCHARGED",
                    url: "https://ericeisaman.github.io/nasa",
                    icon: "auto",
                    keywords: ["【entity", "nasa", "astronomy", "space", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "Micro:bit",
                    url: "https://ericeisaman.github.io/microbit/",
                    icon: "auto",
                    keywords: ["microbit", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "CS1",
                    url: "https://ericeisaman.github.io/cs1/",
                    icon: "auto",
                    keywords: ["cs1", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "Sigma Toonz",
                    url: "https://ericeisaman.github.io/sigma-toonz/",
                    icon: "auto",
                    keywords: ["sigma", "toonz", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "EduCrypt",
                    url: "https://ericeisaman.github.io/educrypt/",
                    icon: "auto",
                    keywords: ["educrypt", "learn", "classroom", "pages", "github", "mysite"]
                },
                {
                    name: "OMG Sigma Pathway",
                    url: "https://omg-sigma-pathway.onrender.com/",
                    icon: "auto",
                    keywords: ["Git", "learn", "classroom", "render", "mysite"]
                },
            ]
        },
        {
            name: "Art, Design, Music & Sprites",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "PAdventures Sprites",
                    url: "https://ericeisaman.github.io/padventures-sprites/",
                    icon: "auto",
                    keywords: ["padventures", "sprites", "art", "music", "pages", "github", "mysite"]
                },
                {
                    name: "Piskel",
                    url: "https://ericeisaman.github.io/piskel/",
                    icon: "auto",
                    keywords: ["piskel", "art", "music", "sprites", "pages", "github", "mysite"]
                },
                {
                    name: "SigmaType",
                    url: "https://ericeisaman.github.io/sigmatype/",
                    icon: "auto",
                    keywords: ["sigma", "typeface", "editor", "art", "font", "pages", "github", "mysite"]
                },
                {
                    name: "SigVid",
                    url: "https://ericeisaman.github.io/sigvid/",
                    icon: "auto",
                    keywords: ["sigma", "video", "editor", "art", "effects", "pages", "github", "mysite"]
                },
                {
                    name: "Virtual Piano",
                    url: "https://ericeisaman.github.io/virtual-piano/",
                    icon: "auto",
                    keywords: ["virtual", "piano", "art", "music", "sprites", "pages", "github", "mysite"]
                },
                {
                    name: "JS Music",
                    url: "https://ericeisaman.github.io/javascriptmusic/",
                    icon: "auto",
                    keywords: ["sequencer", "midi", "music", "pages", "github", "mysite"]
                },
                {
                    name: "Moodist",
                    url: "https://ericeisaman.github.io/moodist/",
                    icon: "auto",
                    keywords: ["moodist", "art", "music", "sprites", "pages", "github", "mysite"]
                },
                {
                    name: "Blockbench",
                    url: "https://ericeisaman.github.io/blockbench/",
                    icon: "auto",
                    keywords: ["3d", "minecraft", "editor", "art", "textures", "pages", "github", "mysite"]
                },
                {
                    name: "Chilli3D",
                    url: "https://ericeisaman.github.io/chili3d/",
                    icon: "auto",
                    keywords: ["3d", "CAD", "editor", "engineering", "mechanical", "pages", "github", "mysite"]
                },
                {
                    name: "Pascal 3D Editor",
                    url: "https://ericeisaman.github.io/3deditor/",
                    icon: "auto",
                    keywords: ["3d", "CAD", "editor", "MCP", "engineering", "mechanical", "pages", "github", "mysite"]
                },
                {
                    name: "noclip Classic Game Environments",
                    url: "https://noclip.website/",
                    icon: "auto",
                    keywords: ["3d", "game", "design", "mario", "n64", "environments", "noclip", "education"]
                },
            ]
        },
        {
            name: "Tools & Security",
            collapsible: true,
            collapsed: false,
            mobileCollapsed: true,
            items: [
                {
                    name: "Passgen",
                    url: "https://ericeisaman.github.io/passgen/",
                    icon: "auto",
                    keywords: ["passgen", "tools", "security", "pages", "github", "mysite"]
                },
                {
                    name: "Passtrength",
                    url: "https://ericeisaman.github.io/passtrength/",
                    icon: "auto",
                    keywords: ["passtrength", "tools", "security", "pages", "github", "mysite"]
                },
                {
                    name: "Hashmo",
                    url: "https://ericeisaman.github.io/hashmo/",
                    icon: "auto",
                    keywords: ["hashmo", "tools", "security", "pages", "github", "mysite"]
                },
                {
                    name: "SecTools",
                    url: "https://ericeisaman.github.io/secTools/",
                    icon: "auto",
                    keywords: ["sectools", "tools", "security", "pages", "github", "mysite"]
                },
                {
                    name: "Security",
                    url: "https://ericeisaman.github.io/security/",
                    icon: "auto",
                    keywords: ["security", "tools", "pages", "github", "mysite"]
                },
                {
                    name: "OSIRIS",
                    url: "https://osiris-207.onrender.com/?layers=maritime,satellites,cctv,cctv_previews,live_news,earthquakes,global_incidents,day_night,cables,sdk_sea,sdk_air,sdk_naval,wind_controls,rain_controls",
                    icon: "auto",
                    keywords: ["security", "tools", "OSINT", "pages", "github", "mysite"]
                },
            ]
        },
    ]
};

// Make it globally available
window.DASHKEY_LINKS = DASHKEY_LINKS;
