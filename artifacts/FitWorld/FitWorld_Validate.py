"""Validate the open FitWorld scene and write a concise inventory beside it."""
import bpy, json
from pathlib import Path

scene = bpy.context.scene
required = ['Buildings','Roads','Vehicles','Vegetation','Water','Interiors',
            'Props','Lighting','Landmarks','Gameplay Areas','Terrain','Cameras']
missing = [name for name in required if name not in bpy.data.collections]
meshes = [o for o in scene.objects if o.type == 'MESH']
bad = [o.name for o in meshes if not o.data.vertices or not o.data.polygons]
cameras = [o.name for o in scene.objects if o.type == 'CAMERA']
unique = {o.data.as_pointer(): o.data for o in meshes}
report = {
    'blender': bpy.app.version_string,
    'scene_objects': len(scene.objects), 'mesh_objects': len(meshes),
    'unique_meshes': len(unique),
    'unique_mesh_polygons': sum(len(m.polygons) for m in unique.values()),
    'materials': len(bpy.data.materials), 'cameras': sorted(cameras),
    'collections': required, 'missing_collections': missing, 'empty_meshes': bad,
    'active_camera': scene.camera.name if scene.camera else None,
}
out = Path(bpy.data.filepath).parent / 'FitWorld_Validation.json'
out.write_text(json.dumps(report, indent=2), encoding='utf8')
print(json.dumps(report, indent=2))
if missing or bad or not scene.camera or len(cameras) < 6:
    raise RuntimeError('FitWorld validation failed')
