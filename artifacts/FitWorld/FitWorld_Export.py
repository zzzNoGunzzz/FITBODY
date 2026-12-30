"""Export the saved scene's mesh geometry to glTF for Three.js.
Run in Blender with FitWorld_Master.blend loaded and pass -- <output.glb>.
The source blend remains unchanged. Procedural shader effects need baking for glTF.
"""
import bpy, sys
from pathlib import Path

args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
out = Path(args[0] if args else Path(bpy.data.filepath).with_suffix('.glb')).resolve()
bpy.ops.object.select_all(action='DESELECT')
for obj in bpy.context.scene.objects:
    if obj.type == 'MESH' and not obj.hide_render:
        obj.select_set(True)
# Provide a constant base color for shaders whose color is procedural in Blender.
for mat in bpy.data.materials:
    if not mat.use_nodes:
        continue
    bs = mat.node_tree.nodes.get('Principled BSDF')
    if bs and bs.inputs['Base Color'].is_linked:
        for link in list(bs.inputs['Base Color'].links):
            mat.node_tree.links.remove(link)
        bs.inputs['Base Color'].default_value = mat.diffuse_color

bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', use_selection=True,
                         export_cameras=False, export_lights=False, export_extras=True)
print('Exported', out)
