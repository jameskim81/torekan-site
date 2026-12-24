# photo/: the photo look of the 3D trip (flag `tripPhoto`, `?real=1`)

Everything here comes from [Poly Haven](https://polyhaven.com) and is CC0 1.0 (public domain): free to use, change and ship, no credit required. Listed so that the origin stays known.

- `*.exr`: light measured in real places, 512 px, as packed in the npm package `@pmndrs/assets` 1.7.0 (`hdri/`): day = park, city = city, sunset = sunset, dusk = dawn, night = night, indoor = lobby, station = warehouse.
- `*.webp`: surfaces, resized, their mean colour set to that of the drawn surface they replace (`-n` normal map, `-r` roughness).

| file | Poly Haven texture | authors |
| --- | --- | --- |
| `asphalt` | [asphalt_04](https://polyhaven.com/a/asphalt_04) | Jenelle van Heerden, Sergej Majboroda |
| `concrete` | [painted_plaster_wall](https://polyhaven.com/a/painted_plaster_wall) | Amal Kumar |
| `pavers` | [concrete_pavers_02](https://polyhaven.com/a/concrete_pavers_02) | Amal Kumar |
| `granite` | [granite_tile_03](https://polyhaven.com/a/granite_tile_03) | Charlotte Baglioni |
| `brick` | [red_brick_03](https://polyhaven.com/a/red_brick_03) | Rob Tuytel |
| `wood` | [oak_wood_planks](https://polyhaven.com/a/oak_wood_planks) | Dimitrios Savva |
| `grass` | [sparse_grass](https://polyhaven.com/a/sparse_grass) | Amal Kumar |
| `sand` | [damp_beach_sand](https://polyhaven.com/a/damp_beach_sand) | Dimitrios Savva |
| `ashlar` | [sandstone_blocks_05](https://polyhaven.com/a/sandstone_blocks_05) | Rob Tuytel |

For `?hd=1` (flag `tripDetail`), surfaces that take the place of one of the above in some scenes (`SCENE_LOOK` in `../flow.js`):

| file | Poly Haven texture | authors |
| --- | --- | --- |
| `paversBlock` | [brick_pavement_03](https://polyhaven.com/a/brick_pavement_03) | Charlotte Baglioni |
| `paversMix` | [pavement_03](https://polyhaven.com/a/pavement_03) | Dario Barresi, Charlotte Baglioni |
| `paversStone` | [rock_tile_floor](https://polyhaven.com/a/rock_tile_floor) | Charlotte Baglioni |
| `graniteGrid` | [granite_tile_04](https://polyhaven.com/a/granite_tile_04) | Amal Kumar |
| `brickOld` | [brick_wall_006](https://polyhaven.com/a/brick_wall_006) | Jan Burghardt |
| `brickDark` | [brick_wall_10](https://polyhaven.com/a/brick_wall_10) | Dimitrios Savva |
| `concretePanel` | [concrete_wall_008](https://polyhaven.com/a/concrete_wall_008) | Dario Barresi, Charlotte Baglioni |
| `plaster` | [white_plaster_02](https://polyhaven.com/a/white_plaster_02) | Rob Tuytel |
| `woodDark` | [dark_wooden_planks](https://polyhaven.com/a/dark_wooden_planks) | Amal Kumar |
| `woodDeck` | [weathered_planks](https://polyhaven.com/a/weathered_planks) | Dario Barresi, Dimitrios Savva |
| `lawn` | [leafy_grass](https://polyhaven.com/a/leafy_grass) | Charlotte Baglioni |

`hd/*.webp`: all of these at 2048 px (`-n` 1024 px), for picture quality 中＋ and 高; the roughness map is the small one.

`../hero-stage.webp` is a screenshot of the game in this look.
