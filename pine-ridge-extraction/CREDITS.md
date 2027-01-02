# Asset Credits & Licenses — Pine Ridge Extraction

All downloaded external assets in `public/` are **CC0 1.0 Universal (Public Domain)** from **Poly Haven** (no login required).

| Local Path | Asset | Source | License |
| :--- | :--- | :--- | :--- |
| `public/hdri/forest_sky.hdr` | Fouriesburg Mountain Cloudy (`1k` HDR) | https://polyhaven.com/a/fouriesburg_mountain_cloudy | CC0 |
| `public/textures/mud/*.ktx2` | Mud Forest (`1k` Diffuse, Normal GL, Roughness, AO) | https://polyhaven.com/a/mud_forest | CC0 |
| `public/textures/dirt/*.ktx2` | Dirt Floor (`1k` Diffuse, Normal GL, Roughness) | https://polyhaven.com/a/dirt_floor | CC0 |
| `public/textures/rock/*.ktx2` | Dark Rock (`1k` Diffuse, Normal GL, Roughness, AO) | https://polyhaven.com/a/dark_rock | CC0 |
| `public/textures/snow/*.ktx2` | Snow 02 (`1k` Diffuse, Normal GL, Roughness) | https://polyhaven.com/a/snow_02 | CC0 |
| `public/textures/bark/*.ktx2` | Bark Brown 02 (`1k` Diffuse, Normal GL, Roughness) | https://polyhaven.com/a/bark_brown_02 | CC0 |
| `public/basis/*` | Basis Universal transcoder (KTX2 textures) | `node_modules/three/examples/jsm/libs/basis/` (Apache 2.0) | Apache 2.0 |
| `public/models/plants.glb`, `public/textures/plants/*` | Fir Tree 01, Searsia Lucida, Grass Medium 02 | https://polyhaven.com | CC0 |
| `public/models/rocks.glb` | Rock Moss Set 01 | https://polyhaven.com/a/rock_moss_set_01 | CC0 |
| bodies and faces in `guard`, `guard2`, `guard_snow`, `sniper`, `heavy`, `general`, `ghost`, `pilot`, `arms` | MakeHuman system assets | https://static.makehumancommunity.org/ | CC0 |

The `.ktx2` files are GPU-compressed versions of the original JPGs in `assets-src/textures/`, made by `tools/build_textures.py`.

## Made for our own games
Clothes, gear, rifle, helicopter, radar, gate, antenna, barrel, crate, truck, container, fuel tank, generator, sandbags and all animations of people come from `nizhal-douthyam`, the other game in this repository, whose scripts made them. `tools/build_models.mjs` turns them into the phone-sized files in `public/models/`.

The guard dog, time bomb, reactor core, sentry gun, drone, missile launcher, console, tent, watchtower, light mast and barbed wire were made for this game by `tools/guard_dog.py` and `tools/mission_models.py`, the camouflage net and the wreck by `tools/long_watch.py`.
