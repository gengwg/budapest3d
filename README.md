# Budapest in 3D

A 3D model of central Budapest that runs in the browser, hills included. Ride a bike, fly, take tram 2 along the Danube or follow a tour, in Hungarian or English. Built with [Three.js](https://threejs.org), inspired by Roy Tan's [Singapore in 3D](https://sg3d.chazrt.com). Its siblings are [Paris](https://github.com/gengwg/paris3d), [Oslo](https://github.com/gengwg/oslo3d), [Geneva](https://github.com/gengwg/geneva3d), [Warsaw](https://github.com/gengwg/warsaw3d), [Fremont](https://github.com/gengwg/fremont3d), [Baoding](https://github.com/gengwg/baoding3d) and [Wangdu](https://github.com/gengwg/wangdu3d).

## Run it

There is no build step for the site. Serve the `site` folder and open it:

```sh
python3 -m http.server -d site 8000
```

## Rebuild the map

`site/city.json` is made from the files in `data/`:

```sh
node tools/build-city.mjs
```

To refresh `data/` itself, run the three `.overpassql` queries in it against an Overpass server, save the results as `osm.json`, `bld.json` and `tree.json`, then run `uv run --no-project --with pillow --with numpy python tools/prepare-data.py <folder>`. That step also downloads the terrain.

## What is real and what is not

Streets, tram tracks, railways, the river, zebra crossings, parking spaces, trees and buildings are at their real positions, and the trams follow real tracks and stop at real stops. The Buda hills come from public elevation data, smoothed; Pest is drawn flat. Where the map has no number of storeys, the height of a house is a guess. Bridges are lifted wherever the map marks one, and trams pass the bridgeheads at street level where the real ones dip below. Walls, roofs, shop signs, people, traffic and the trees inside the woods are illustrative. Most landmarks are modelled by hand, and their cards say what is estimated.

## Data

- OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright)
- [Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) on AWS: EU-DEM, produced using Copernicus data and information funded by the European Union

The code is under the [MIT licence](LICENSE).
