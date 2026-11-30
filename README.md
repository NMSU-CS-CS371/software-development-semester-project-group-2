# Welcome to BetterNMSUMaps readme by The Brainy Bunch
 **Project file:** `software-development-semester-project-group-2`

 **Project link:** https://nmsu-cs-cs371.github.io/software-development-semester-project-group-2/
 
 **Suggested Project file:** `software-development-semester-project-BetterNMSUMaps`

 **Possible nickname for future:** `Navigate NMSU Map`

 This uses GitHub Pages for publishing, and testing.

 # Team Members
 * Sebastian Salgado,
 * Brock Patten,
 * Wax Sahm,
 * Taymari La Cour,
 * Matthew Holets

 ## Overview
 A simple campus map for New Mexico State University. Open the page, see the internal buildings floorplan, and tap one to open info sheet.
 The map stays on campus. Building names, colors, and text come from `config.yml` and the files in `data/`, so you can update those without changing the page layout.
 Published to the web with GitHub Pages.


## Features
- Interactive map bounded & centered on NMSU campus
- Info badges you can tap on
- Building names that appear as you zoom in
- An info sheet with the location name, floorplan, description, address, building number, year built, and floor count
- A link to the same building on NMSU’s official map
- Changeable colors and wording lives in `config.yml`
- Floorplan data lives in `data/floors`
- Buildings data lives in `data/buildings.geojson`
- Descriptions live inside `data/descriptions.json`
- Pathfinding from your location to buildings and rooms
- Pathfinding with time estimates for walking,biking, and driving
  
  
## Buildings on the map
- Hardman and Jacobs Undergraduate Learning Center
- Jett Hall 
- Corbett Center Student Union 
- Science Hall 
- Biology Annex
- Hadley Hall
- Rentfrow Hall
- Gardiner Hall
- Business Complex Building
- Branson Library
- Engineering Complex I
- Skeen Hall
- NMSU Bookstore
- Devasthali Hall
- Music Building
- Goddard Hall
- Astronomy Building
- Foster Hall
- Milton Hall
- More Being Added


# Project Structure
**File Tree:** `software-development-semester-project-group-2`

**Root Path:** `/software-development-semester-project-group-2`

```If you notice this text isnt on the read me its because this line is hidden in the read me. |:D|
├── .github
│   └── workflows
│       ├── autograde.yaml
│       └── check-json.yml
├── data
│   ├── floors
│   │   ├── Business Complex Building
│   │   │   ├── bc-1.floorplan.json
│   │   │   ├── bc-2.floorplan.json
│   │   │   ├── bc-3.floorplan.json
│   │   │   └── building.json
│   │   ├── SVGFLOOPMAPNAMEING.md
│   │   ├── ay-1.svg
│   │   ├── ay-2.svg
│   │   ├── bc-1.svg
│   │   ├── bc-2.svg
│   │   ├── bl-1.svg
│   │   ├── bl-2.svg
│   │   ├── bl-3.svg
│   │   ├── bl-4.svg
│   │   ├── bx-1.svg
│   │   ├── fh-1.svg
│   │   ├── fh-2.svg
│   │   ├── gn-1.svg
│   │   ├── gn-2.svg
│   │   ├── go-1.svg
│   │   ├── go-2.svg
│   │   ├── go-3.svg
│   │   ├── ha-1.svg
│   │   ├── ha-2.svg
│   │   ├── hh-1.svg
│   │   ├── hh-2.svg
│   │   ├── jh-0.svg
│   │   ├── jh-1.svg
│   │   ├── jh-2.svg
│   │   ├── mh-0.svg
│   │   ├── mh-1.svg
│   │   ├── rh-1.svg
│   │   ├── sh-1.svg
│   │   ├── sh-2.svg
│   │   └── sh-3.svg
│   ├── routes
│   │   ├── bike.geojson
│   │   ├── drive.geojson
│   │   └── walk.geojson
│   ├── buildings.geojson
│   ├── campuses.geojson
│   ├── descriptions.json
│   ├── parking-lots.geojson
│   └── places.geojson
├── docs
│   ├── Non-functional-Requirements.md
│   ├── Sprints.md
│   └── Verification-and-Validation.md
├── js
│   ├── actionButtons
│   │   ├── actionPill.js
│   │   ├── directionsButton.js
│   │   ├── mapFiltersButton.js
│   │   └── mapSettingPill.js
│   ├── betterdirections
│   │   ├── indoor
│   │   │   ├── floorplanReader.js
│   │   │   ├── hallwayGraph.js
│   │   │   ├── hallways.js
│   │   │   ├── indoorRoute.js
│   │   │   └── placeOnHallway.js
│   │   ├── outdoor
│   │   │   ├── directions.js
│   │   │   ├── routeCard.js
│   │   │   ├── routeData.js
│   │   │   ├── routeDrawing.js
│   │   │   ├── routeMath.js
│   │   │   └── turns.js
│   │   └── shared
│   │       ├── dijkstra.js
│   │       └── geometry.js
│   ├── core
│   │   ├── config.js
│   │   ├── dialogs.js
│   │   ├── html.js
│   │   ├── jsonErrorLocator.js
│   │   ├── storage.js
│   │   ├── store.js
│   │   ├── urlPaths.js
│   │   └── waitOneFrame.js
│   ├── logic
│   │   ├── elevators.js
│   │   ├── floorRooms.js
│   │   ├── geo.js
│   │   ├── mapBounds.js
│   │   ├── planScale.js
│   │   └── searchMatch.js
│   ├── map
│   │   ├── badges.js
│   │   ├── campusMap.js
│   │   ├── campusMapSettings.js
│   │   ├── compass.js
│   │   ├── myLocation.js
│   │   └── parkingLayers.js
│   ├── pages
│   │   ├── locations.js
│   │   ├── menu.js
│   │   └── search.js
│   ├── sheet
│   │   ├── infoSheet.js
│   │   ├── infoSheetFloorPlan.js
│   │   └── infoSheetFullView.js
│   └── main.js
├── styles
│   ├── actionPill.css
│   ├── baseStyle.css
│   ├── locationsStyle.css
│   ├── mapStyle.css
│   ├── menuStyle.css
│   ├── routePill.css
│   ├── searchStyle.css
│   └── sheetStyle.css
├── tests
│   ├── fixtures
│   │   ├── broken-buildings.geojson
│   │   └── broken-descriptions.json
│   ├── dijkstra.test.js
│   ├── directions.test.js
│   ├── geometry.test.js
│   ├── hallwayGraph.test.js
│   ├── hallways.test.js
│   ├── indoorRouteNew.test.js
│   ├── jsonErrorLocator.test.js
│   ├── placeOnHallway.test.js
│   ├── places.test.js
│   ├── planScale.test.js
│   ├── searchMatch.test.js
│   └── test_build_places.py
├── tools
│   ├── NMSUMapScraper.java
│   ├── README.md
│   ├── build_places.py
│   ├── gson-2.11.0.jar
│   ├── indoor_routes.py
│   └── parks.json
├── .classroom50.yaml
├── .gitignore
├── README.md
├── apple-touch-icon.png
├── config.yml
├── favicon-32.png
├── favicon.svg
├── index.html
└── package.json
```


## Use by NMSU
This project is coursework for CS 371. The course and the instructor may use it for class.

If New Mexico State University wants to adopt Better NMSU Maps as an official campus service, The Brainy Bunch asks for a written agreement first. That agreement should include compensation for the team, such as a stipend or scholarship. Viewing the public GitHub Pages site is not that agreement.
