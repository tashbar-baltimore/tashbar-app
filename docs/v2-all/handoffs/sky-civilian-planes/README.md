# Earned civilian airframes — G-HOVER Sky Command
Three separate original low-poly meshes on top of the exact island/airstrip model parent e0eecfb9dd3019b9acacd08f855773b8841ab942. No game code changed. 
- Hawk: 129,420 bytes / 1,024 triangles, original high wing cab and white band/tips, blue body and long twin floats replacing wheels.
- Storm: 95,272 bytes / 780 triangles, silver low swept wings, navy stripe and bubble canopy, distinct 3-blade prop.
- Gold: 104,296 bytes / 840 triangles, high wing, cream-and-gold central cabin and two cream tail booms/fins, navy cowl.
All face +z, metre units, separated plane and prop nodes (hub near z=2.65). Original prop low point can cross below y=0 during spin; all landing gear or floats have ground contact at y=0. All within 300KB each and structurally validated (GLB header length / buffer view bounds; 0 degenerate triangles, 0 nonfinite positions). Existing approved slate/planks textures only; no new raster or generated paintings. 
Rebuild: node tools/game-art/models.js game-plane-hawk game-plane-storm game-plane-gold
Owner integration: use distinct model filenames on actual earned state (do not repaint the old plane). Preserve old red model, animation/prop rotation centered on local hub, keep each plane's selection/progress mechanics and keyboard/touch. Check visual quality/actual loaded models and camera alignment at phone and Chromebook widths; verify landing/takeoff and no clipping. Gameplay placement and render QA NOT done here; no publication.
