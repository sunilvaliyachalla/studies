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
| `public/draco/*` | Three.js Draco glTF Decoder | `node_modules/three/examples/jsm/libs/draco/gltf/` (Apache 2.0) | Apache 2.0 |

The `.ktx2` files are GPU-compressed versions of the original JPGs in `assets-src/textures/`, made by `tools/build_textures.py`.

## Procedural Fallback Models
`rifle.glb`, `enemy.glb`, `pine_tree.glb`, and `rock.glb` are built procedurally at runtime (multi-part tactical carbine, articulated soldiers, drooping alpha-masked pine trees, displaced alpine boulders textured with the real CC0 `dark_rock` and `bark_brown_02` maps) so the game stays well under the web size budget and achieves smooth WebGL2 instanced performance. You can drop any custom `.glb` (including Draco/Meshopt-compressed models) into `public/models/` at any time to override them automatically:
- `public/models/rifle.glb`
- `public/models/enemy.glb`
- `public/models/pine_tree.glb`
- `public/models/rock.glb`
- `public/hdri/forest_sky.hdr` (replace with any HDRI)

If you drop in CC-BY models from Sketchfab, record the author and source URL here.
