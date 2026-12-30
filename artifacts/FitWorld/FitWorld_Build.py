"""FitWorld procedural environment for Blender 5.3. Run with --background --python.
Coordinates are metres. The plan is written before any geometry is created.
"""
import bpy, math, random, os, sys, json, argparse
from mathutils import Vector
from pathlib import Path
from math import sin, cos, pi

parser = argparse.ArgumentParser()
parser.add_argument('--output', default=str(Path(__file__).resolve().parent) if '__file__' in globals() else os.getcwd())
parser.add_argument('--no-render', action='store_true')
parser.add_argument('--render-only', action='store_true')
args = parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
OUT = Path(args.output).resolve(); OUT.mkdir(parents=True, exist_ok=True)
(OUT/'FitWorld_Assets').mkdir(exist_ok=True)
R = random.Random(7319)
XROADS = [-735,-420,-110,200,465]
YROADS = [-730,-410,-90,230,550,730]
DISTRICTS = [
 ['Residential','Sports','Commercial','Coastal'],
 ['Residential','Downtown','Social','Coastal'],
 ['Residential','Downtown','Commercial','Coastal'],
 ['Social','Nature','Sports','Coastal'],
 ['Nature','Nature','Nature','Coastal']]
blocks=[]
for j in range(5):
 for i in range(4):
  blocks.append(dict(id=f'{j+1}{i+1}',district=DISTRICTS[j][i],bounds=[XROADS[i]+12,YROADS[j]+12,XROADS[i+1]-12,YROADS[j+1]-12]))
plan=dict(units='metres', extent=[-800,-800,800,800], land_east=465, roads_x=XROADS, roads_y=YROADS, blocks=blocks,
 landmarks={'Observation Tower':[-265,70], 'Stadium':[45,390], 'Falls':[-265,495], 'Lighthouse':[475,455], 'Marina':[485,-260]})
(OUT/'FitWorld_Assets'/'World_Plan.json').write_text(json.dumps(plan,indent=2),encoding='utf8')
# Scaled planning diagram, north at top.
svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">','<rect width="800" height="800" fill="#4095ad"/>','<rect x="0" y="0" width="634" height="800" fill="#d9bd83"/>','<rect x="0" y="0" width="633" height="800" fill="#536473"/>']
colors={'Residential':'#83b891','Downtown':'#5c91b7','Commercial':'#d9a15c','Nature':'#529966','Sports':'#b278a4','Social':'#db8173','Coastal':'#b99465'}
for b in blocks:
 x,y,xx,yy=b['bounds']; sx=(x+800)/2; sy=(800-yy)/2
 svg.append(f'<rect x="{sx}" y="{sy}" width="{(xx-x)/2}" height="{(yy-y)/2}" rx="5" fill="{colors[b["district"]]}"/>')
 svg.append(f'<text x="{sx+5}" y="{sy+17}" font-size="11" fill="white">{b["district"]}</text>')
svg.append('<text x="700" y="400" fill="white" font-size="20">Ocean</text></svg>')
(OUT/'FitWorld_Assets'/'World_Plan.svg').write_text(''.join(svg),encoding='utf8')

if args.render_only:
 bpy.ops.wm.open_mainfile(filepath=str(OUT/'FitWorld_Master.blend'))
else:
 bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
 for c in list(bpy.data.collections):
  if c.name != 'Collection': bpy.data.collections.remove(c)
 root=bpy.data.collections.get('Collection'); root.name='FITWORLD'
 def collection(name, parent=root):
  c=bpy.data.collections.new(name); parent.children.link(c); return c
 C={n:collection(n) for n in ['Buildings','Roads','Vehicles','Vegetation','Water','Interiors','Props','Lighting','Landmarks','Gameplay Areas','Terrain','Cameras']}
 mats=[]
 def material(name, rgb, rough=.55, metal=0, emission=0, noise=0, transmission=0):
  m=bpy.data.materials.new(name); m.diffuse_color=(*rgb,1); m.use_nodes=True
  p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*rgb,1)
  p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
  p.inputs['Transmission Weight'].default_value=transmission
  if emission:
   p.inputs['Emission Color'].default_value=(*rgb,1); p.inputs['Emission Strength'].default_value=emission
  if noise:
   n=m.node_tree.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=noise; n.inputs['Detail'].default_value=3
   tc=m.node_tree.nodes.new('ShaderNodeTexCoord'); m.node_tree.links.new(tc.outputs['Object'],n.inputs['Vector'])
   bump=m.node_tree.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value=.23; bump.inputs['Distance'].default_value=.09
   m.node_tree.links.new(n.outputs['Fac'],bump.inputs['Height']); m.node_tree.links.new(bump.outputs['Normal'],p.inputs['Normal'])
  mats.append(m); return len(mats)-1
 grass=material('Meadow | moss green',(.17,.36,.16),noise=1.8)
 lawn=material('Turf | emerald',(.075,.29,.16),noise=3)
 pale=material('Limestone | warm ivory',(.72,.66,.51),noise=4)
 concrete=material('Concrete | mist',(.46,.53,.53),noise=5)
 dark=material('Graphite metal',(.055,.085,.105),.32,.65)
 road=material('Asphalt',(.065,.085,.10),.83,noise=7)
 walk=material('Paving | sandstone',(.53,.46,.34),noise=6)
 white=material('Road paint',(.88,.87,.72),.65)
 glass=material('Glazing | ocean teal',(.075,.33,.39),.18,.55)
 blueglass=material('Glazing | blue',(.12,.25,.39),.2,.55)
 warmglass=material('Glazing | bronze',(.35,.24,.12),.23,.52)
 wood=material('Timber | cedar',(.39,.19,.075),noise=4)
 gold=material('Brass',(.72,.45,.12),.28,.65)
 coral=material('Terracotta',(.69,.20,.105))
 mint=material('Jade enamel',(.045,.48,.39),.3,.25)
 lilac=material('Orchid enamel',(.42,.24,.53),.32,.2)
 cream=material('Porcelain',(.87,.78,.61),.36)
 leaf=material('Leaves | sun',(.22,.49,.12),noise=3)
 leaf2=material('Leaves | forest',(.055,.25,.10),noise=3)
 trunk=material('Bark',(.19,.09,.035),noise=6)
 flower=material('Flowers | apricot',(.95,.34,.17))
 light=material('Warm luminaires',(1,.66,.28),.3,emission=2)
 sand=material('Beach | fine sand',(.72,.54,.28),noise=5)
 rock=material('Basalt',(.20,.25,.24),noise=3)
 ocean=material('Ocean | rippled jade',(.025,.32,.39),.19,.28,noise=.75)
 river=material('Fresh water | turquoise',(.04,.43,.39),.22,.2,noise=1.3)
 foam=material('Sea foam',(.62,.84,.79),.3)
 pool=material('Pool tile',(.12,.62,.65),.3)
 rubber=material('Track | terracotta',(.52,.15,.085),.85,noise=5)
 cascade=material('Cascade | aerated water',(.15,.57,.53),.24,.12)
 nt=mats[cascade].node_tree; bs=nt.nodes.get('Principled BSDF')
 tc=nt.nodes.new('ShaderNodeTexCoord'); stretch=nt.nodes.new('ShaderNodeVectorMath'); stretch.operation='MULTIPLY'
 stretch.inputs[1].default_value=(2.8,1.4,.25); nt.links.new(tc.outputs['Object'],stretch.inputs[0])
 noise=nt.nodes.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value=2.2; noise.inputs['Detail'].default_value=4
 nt.links.new(stretch.outputs['Vector'],noise.inputs['Vector'])
 ramp=nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position=.25; ramp.color_ramp.elements[0].color=(.025,.24,.23,1)
 ramp.color_ramp.elements[1].position=.72; ramp.color_ramp.elements[1].color=(.73,.91,.84,1)
 mid=ramp.color_ramp.elements.new(.56); mid.color=(.16,.55,.50,1)
 nt.links.new(noise.outputs['Fac'],ramp.inputs[0]); nt.links.new(ramp.outputs['Color'],bs.inputs['Base Color'])
 bump=nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value=.45; bump.inputs['Distance'].default_value=.15
 nt.links.new(noise.outputs['Fac'],bump.inputs['Height']); nt.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
 # Large-scale water color variation complements the finer normal texture.
 for idx,lo,hi in [(ocean,(.008,.15,.23),(.055,.43,.45)),(river,(.015,.27,.24),(.12,.53,.43))]:
  nt=mats[idx].node_tree; bs=nt.nodes.get('Principled BSDF')
  tex=nt.nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value=.018; tex.inputs['Detail'].default_value=2
  coord=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(coord.outputs['Object'],tex.inputs['Vector'])
  ramp=nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position=.18; ramp.color_ramp.elements[0].color=(*lo,1)
  ramp.color_ramp.elements[1].position=.82; ramp.color_ramp.elements[1].color=(*hi,1)
  nt.links.new(tex.outputs['Fac'],ramp.inputs[0]); nt.links.new(ramp.outputs['Color'],bs.inputs['Base Color'])
 palette=[pale,concrete,coral,mint,lilac,cream]
 def rrpoints(x,y,w,d,r,n=4):
  r=min(r,w/2-.001,d/2-.001); pts=[]
  for cx,cy,a in [(x+w/2-r,y+d/2-r,0),(x-w/2+r,y+d/2-r,90),(x-w/2+r,y-d/2+r,180),(x+w/2-r,y-d/2+r,270)]:
   for k in range(n+1):
    t=(a+k*90/n)*pi/180; pts.append((cx+r*cos(t),cy+r*sin(t)))
  return pts
 class Mesh:
  def __init__(self): self.v=[]; self.f=[]; self.mi=[]
  def poly(self,verts,faces,m):
   off=len(self.v); self.v.extend(verts)
   for f in faces: self.f.append(tuple(off+i for i in f)); self.mi.append(m)
  def prism(self,pts,z,h,m):
   n=len(pts); vs=[(x,y,z) for x,y in pts]+[(x,y,z+h) for x,y in pts]
   fs=[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
   self.poly(vs,fs,m)
  def box(self,x,y,z,w,d,h,m):
   self.prism([(x-w/2,y-d/2),(x+w/2,y-d/2),(x+w/2,y+d/2),(x-w/2,y+d/2)],z,h,m)
  def round(self,x,y,z,w,d,h,r,m): self.prism(rrpoints(x,y,w,d,r),z,h,m)
  def cyl(self,x,y,z,r,h,m,n=12,rt=None):
   if rt is None: rt=r
   vs=[(x+rad*cos(2*pi*i/n),y+rad*sin(2*pi*i/n),zz) for rad,zz in [(r,z),(rt,z+h)] for i in range(n)]
   self.poly(vs,[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m)
  def ell(self,x,y,z,rx,ry,rz,m,n=9,rings=5):
   vs=[]
   for j in range(rings+1):
    a=-pi/2+pi*j/rings
    for i in range(n):
     t=2*pi*i/n; vs.append((x+rx*cos(a)*cos(t),y+ry*cos(a)*sin(t),z+rz*sin(a)))
   self.poly(vs,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(rings) for i in range(n)],m)
  def ring(self,x,y,z,r,t,m,n=40):
   vs=[(x+rad*cos(2*pi*i/n),y+rad*sin(2*pi*i/n),z) for rad in [r-t/2,r+t/2] for i in range(n)]
   self.poly(vs,[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],m)
  def ribbon(self,points,width,z,m):
   vs=[]
   for k,(x,y) in enumerate(points):
    a=points[max(0,k-1)]; b=points[min(len(points)-1,k+1)]; dx=b[0]-a[0]; dy=b[1]-a[1]; l=math.hypot(dx,dy) or 1
    vs.extend([(x-dy/l*width/2,y+dx/l*width/2,z),(x+dy/l*width/2,y-dx/l*width/2,z)])
   self.poly(vs,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(len(points)-1)],m)
  def emit(self,name,col):
   if not self.v: return None
   me=bpy.data.meshes.new(name); me.from_pydata(self.v,[],self.f); me.update()
   for m in mats: me.materials.append(m)
   me.polygons.foreach_set('material_index',self.mi)
   me.polygons.foreach_set('use_smooth',[i in (leaf,leaf2,rock) for i in self.mi])
   ob=bpy.data.objects.new(name,me); col.objects.link(ob); return ob
 # Land, coast and water
 a=Mesh(); a.box(-165,0,-6,1260,1600,6,grass); a.emit('Landmass | 1.6 km',C['Terrain'])
 a=Mesh(); a.box(638,0,-2,325,1600,1.7,ocean)
 shore=[(466+8*sin(y/105)+4*sin(y/37),y) for y in range(-800,801,10)]
 # beach strip between the fixed promenade and irregular shore
 verts=[(x,y,.025) for x,y in shore for x in (444,x+27)]
 a.poly(verts,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(len(shore)-1)],sand)
 a.ribbon([(x+29,y) for x,y in shore],2,-.26,foam)
 a.emit('Ocean and tidal beach',C['Water'])
 # Roads, sidewalks, lane markings, crossings and coastal promenade
 a=Mesh(); p=Mesh()
 for x in XROADS:
  a.box(x,0,.015,20,1480,.04,road)
  for y in range(-716,725,12):
   if min(abs(y-v) for v in YROADS)>17:
    for dx in [-4,4]: a.box(x+dx,y,.06,.18,5,.025,white)
    a.box(x,y,.06,.24,8,.025,gold)
 for y in YROADS:
  a.box(-135,y,.02,1200,20,.045,road)
  for x in range(-722,460,12):
   if min(abs(x-v) for v in XROADS)>17:
    for dy in [-4,4]: a.box(x,y+dy,.07,5,.18,.025,white)
    a.box(x,y,.07,8,.22,.025,gold)
 for x in XROADS:
  for y in YROADS:
   for t in range(-7,8,2):
    a.box(x+t,y-13,.075,1,3,.025,white); a.box(x+t,y+13,.075,1,3,.025,white)
    a.box(x-13,y+t,.075,3,1,.025,white); a.box(x+13,y+t,.075,3,1,.025,white)
 for b in blocks:
  x,y,xx,yy=b['bounds']; p.round((x+xx)/2,(y+yy)/2,.04,xx-x,yy-y,.14,5,walk)
  p.round((x+xx)/2,(y+yy)/2,.18,xx-x-8,yy-y-8,.08,5,grass if b['district']=='Nature' else concrete)
 p.box(449,0,.05,13,1540,.15,walk)
 a.emit('Road network | lanes and crossings',C['Roads']); p.emit('Sidewalks and district platforms',C['Roads'])

 # Linked vegetation and street furniture prototypes
 def prototype(name,mesh):
  ob=mesh.emit(name,C['Vegetation']); data=ob.data; bpy.data.objects.remove(ob,do_unlink=True); return data
 trees=[]
 for typ in range(4):
  m=Mesh(); height=[5,7,4,6][typ]; m.cyl(0,0,0,.30,height*.65,trunk,8,.19)
  if typ==2:
   for z,r in [(2,2.1),(3.4,1.65),(4.6,1.1)]: m.cyl(0,0,z,r,2,leaf2,9,.08)
  else:
   m.ell(0,0,height,2.3,2.2,2.0,leaf if typ%2 else leaf2,14,8)
   for t in range(4):
    ang=t*pi/2+.4; m.ell(1.35*cos(ang),1.35*sin(ang),height-.55,1.45,1.45,1.4,leaf if t%2 else leaf2,12,7)
  trees.append(prototype('Tree source '+str(typ),m))
 def inst(data,name,x,y,z,col,scale=1,rot=0):
  o=bpy.data.objects.new(name,data); col.objects.link(o); o.location=(x,y,z); o.rotation_euler[2]=rot; o.scale=(scale,)*3; return o
 def tree(x,y,z=.26): inst(R.choice(trees),'Tree',x,y,z,C['Vegetation'],R.uniform(.72,1.25),R.random()*2*pi)
 # Palm source for the coastal promenade.
 pm=Mesh(); pm.cyl(0,0,0,.32,5.7,trunk,9,.18)
 for k in range(9):
  t=2*pi*k/9; dx=cos(t); dy=sin(t)
  pm.poly([(0,0,5.8),(dx*1.5-dy*.6,dy*1.5+dx*.6,6.15),(dx*3.3,dy*3.3,5.3),(dx*1.5+dy*.6,dy*1.5-dx*.6,6.15),(dx*1.6,dy*1.6,6.4)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],leaf if k%2 else leaf2)
 palm=prototype('Palm source',pm)
 def palm_at(x,y,z=.28): inst(palm,'Coastal palm',x,y,z,C['Vegetation'],R.uniform(.8,1.3),R.random()*2*pi)
 props=Mesh()
 def bench(m,x,y,z):
  m.box(x,y,z+.45,2,.65,.16,wood); m.box(x,y+.26,z+.6,2,.12,.55,wood)
  for dx in [-.72,.72]: m.box(x+dx,y,z,.15,.5,.45,dark)
 def lamp(m,x,y,z):
  m.cyl(x,y,z,.16,5.5,dark,8,.09); m.box(x+.5,y,z+5.3,1.25,.25,.18,dark); m.box(x+.8,y,z+5.24,.65,.36,.09,light)
 def planter(m,x,y,z):
  m.round(x,y,z,3.4,3.4,.45,.5,pale); m.cyl(x,y,z+.45,1.3,.06,grass)
  for q in range(5):
   t=q*2*pi/5; m.ell(x+.75*cos(t),y+.75*sin(t),z+.7,.35,.35,.32,flower,6,3)
 for x in XROADS[:-1]:
  for y in range(-700,721,32):
   if min(abs(y-v) for v in YROADS)>24:
    for side in [-1,1]:
     tree(x+side*15,y); lamp(props,x+side*13,y+8,.25)
 for y in YROADS:
  for x in range(-710,440,34):
   if min(abs(x-v) for v in XROADS)>24:
    tree(x,y+15); lamp(props,x+7,y+13,.25)

 def ellipse_ring(m,x,y,z,rx,ry,ix,iy,h,mat,n=64):
  vs=[(x+ax*cos(2*pi*k/n),y+ay*sin(2*pi*k/n),zz) for zz in [z,z+h] for ax,ay in [(rx,ry),(ix,iy)] for k in range(n)]
  fs=[]
  for k in range(n):
   q=(k+1)%n
   fs.extend([(k,q,2*n+q,2*n+k),(n+q,n+k,3*n+k,3*n+q),(2*n+k,2*n+q,3*n+q,3*n+k)])
  m.poly(vs,fs,mat)
 # Architecture: facade ribbons, mullions, recessed bays, terrace crowns.
 def facade(m,x,y,z,w,d,h,style,wall,gl):
  floor=3.6 if h>20 else 3.2; count=max(1,int(h/floor)); floor=h/count
  for k in range(count):
   zz=z+k*floor+.55; wh=floor-.95
   for s in [-1,1]:
    m.box(x,y+s*(d/2+.035),zz,w-3,.12,wh,gl)
    m.box(x+s*(w/2+.035),y,zz,.12,d-3,wh,gl)
   if style in (1,3,4):
    m.round(x,y,z+(k+1)*floor-.27,w+1.5,d+1.5,.26,2,wall)
   if k%2==0 or style==0:
    for dx in range(-int(w/2)+3,int(w/2)-1,5):
     for s in [-1,1]: m.box(x+dx,y+s*(d/2+.14),zz,.25,.24,wh,wall)
    for dy in range(-int(d/2)+3,int(d/2)-1,5):
     for s in [-1,1]: m.box(x+s*(w/2+.14),y+dy,zz,.24,.25,wh,wall)
 def building(m,x,y,w,d,h,style,wall,gl):
  if style==3 and h>26:
   # A gently rotating, tapered tower with continuous slab edges.
   m.round(x,y,.27,w+7,d+7,.35,8,pale)
   count=max(8,int(h/4)); step=h/count; n=32
   def section(k):
    t=k/count; ang=t*.55; rx=w/2*(1-.28*t); ry=d/2*(1-.20*t)
    return [(x+rx*cos(a)*cos(ang)-ry*sin(a)*sin(ang),y+rx*cos(a)*sin(ang)+ry*sin(a)*cos(ang)) for a in [2*pi*q/n for q in range(n)]]
   for k in range(count):
    low=section(k); high=section(k+1); z=.62+k*step
    m.poly([(u,v,zz) for pts,zz in [(low,z),(high,z+step)] for u,v in pts],[(q,(q+1)%n,(q+1)%n+n,q+n) for q in range(n)],gl)
    m.prism(high,z+step-.22,.25,wall)
   m.prism(section(count),.62+h,.65,dark); m.cyl(x,y,h+1.27,4,3,mint,16,2)
   return
  if style==2 and h>26:
   # Oval glass towers contrast with the stepped rectangular skyline.
   m.round(x,y,.27,w+7,d+7,.35,8,pale)
   n=40; rx=w/2; ry=d/2
   pts=[(x+rx*cos(2*pi*k/n),y+ry*sin(2*pi*k/n)) for k in range(n)]
   m.prism(pts,.62,h+4,gl)
   for k in range(int(h/4)+1):
    z=.7+k*4
    ellipse_ring(m,x,y,z,rx+.8,ry+.8,rx-.15,ry-.15,.28,wall,40)
   m.prism([(x+rx*.88*cos(2*pi*k/n),y+ry*.88*sin(2*pi*k/n)) for k in range(n)],h+4.62,2,wall)
   m.cyl(x,y,h+6.62,4,4,mint,16,2); m.cyl(x,y,h+10.62,.35,8,dark,8,.05)
   return
  m.round(x,y,.27,w+7,d+7,.35,4,pale)
  m.round(x,y,.62,w,d,4,3,wall)
  m.box(x,y-d/2-.1,.65,min(w-5,16),.2,3.3,gl)
  m.round(x,y-d/2-1.5,4.1,min(w-3,22),4,.35,1,mint if style==4 else dark)
  if style in (1,3) and h>25:
   low=h*.68; m.round(x,y,4.62,w,d,low,5,wall); facade(m,x,y,4.62,w,d,low,style,wall,gl)
   w*=.76; d*=.79; z=4.62+low; high=h-low
   m.round(x,y,z,w,d,high,4,wall); facade(m,x,y,z,w,d,high,style,wall,gl); top=z+high
  else:
   z=4.62; m.round(x,y,z,w,d,h,5 if style==2 else 3,wall); facade(m,x,y,z,w,d,h,style,wall,gl); top=z+h
  m.round(x,y,top,w+1.6,d+1.6,.55,4,dark)
  m.round(x,y,top+.55,w*.7,d*.7,1.1,3,grass if style==4 else concrete)
  if h>35:
   m.round(x,y,top+1.65,w*.33,d*.33,2.4,2,glass)
  if style==4:
   for dx in [-w*.23,w*.23]: m.ell(x+dx,y,top+2,2.8,2.8,1.7,leaf)
   for k in range(2,int(h/3.6),3):
    for dx in [-w*.30,w*.30]:
     m.box(x+dx,y-d/2-.8,4.62+k*3.6,5,1.8,.30,pale)
     m.ell(x+dx,y-d/2-.8,4.95+k*3.6,2.1,.7,.65,leaf,10,5)
 def house(m,x,y,variant):
  wall=palette[variant%len(palette)]; w=21; d=23; h=5.8 if variant%3 else 8.8
  m.round(x,y,.28,w+8,d+9,.19,3,walk); m.round(x,y,.48,w+5,d+5,.12,2,grass)
  m.round(x,y,.60,w,d,h,1.3,wall)
  for z in [1.3]+([4.3] if h>7 else []):
   for dx in [-7,0,7]:
    m.box(x+dx,y-d/2-.06,z,3.5,.12,2,glass)
    m.box(x+dx,y+d/2+.06,z,3.5,.12,2,glass)
   for dy in [-7,0,7]:
    for s in [-1,1]: m.box(x+s*(w/2+.06),y+dy,z,.12,3.6,2,glass)
  if variant%3==1:
   # Pitched roof, ridge along the long axis.
   zz=.6+h; v=[(x-w/2-1,y-d/2-1,zz),(x+w/2+1,y-d/2-1,zz),(x+w/2+1,y+d/2+1,zz),(x-w/2-1,y+d/2+1,zz),(x,y-d/2-1,zz+3),(x,y+d/2+1,zz+3)]
   m.poly(v,[(0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5)],coral if variant%2 else dark)
  else:
   m.round(x,y,.6+h,w+2,d+2,.45,1.4,dark); m.round(x,y,.6+h+.45,w*.7,d*.7,.35,1.2,grass)
  m.box(x,y-d/2-1.7,3.2,9,3.5,.22,wood)
  for dx in [-4,4]: m.cyl(x+dx,y-d/2-2.8,.6,.13,2.6,dark,8)
  m.box(x,y-d/2-.15,.6,1.6,.22,2.7,wood)
 def shop(m,x,y,idx):
  w=19; d=35; h=7+(idx%3)*2; wall=[coral,mint,lilac,cream][idx%4]
  m.round(x,y,.28,w+2,d+2,.22,1.5,pale); m.round(x,y,.5,w,d,h,1.4,wall)
  m.box(x,y-d/2-.08,.8,w-2,.16,3.4,warmglass)
  m.box(x,y-d/2-1.1,4.3,w-1,3,.32,wall)
  for dx in [-6,-2,2,6]: m.box(x+dx,y-d/2-.2,.8,.18,.2,3.4,gold)
  m.box(x,y-d/2-.16,5,w-2,.18,1.2,dark)
  m.round(x,y,.5+h,w+1,d+1,.5,1.5,dark)
 def pavilion(m,inside,x,y,w,d,kind,roofcol):
  z=.48; m.round(x,y,.27,w+6,d+6,.22,3,pale)
  inside.box(x,y,z,w,d,.2,wood if kind in ('Cafe','Restaurant','Hotel') else concrete)
  # Solid rear wall and side walls leave a broad, walkable front entrance.
  inside.box(x,y+d/2-.3,z,w,.6,4.6,pale)
  for s in [-1,1]:
   inside.box(x+s*(w/2-.3),y,z,.6,d,4.6,pale)
   inside.box(x+s*(w/2+.02),y,z+1,.12,d-2,2.8,glass)
   inside.box(x+s*(w/4+2),y-d/2,z,w/2-4,.16,3.6,glass)
  for dx in [-w/2+1,-4,4,w/2-1]: inside.box(x+dx,y-d/2,z,.38,.38,4.6,dark)
  inside.box(x,y+d/2-2,z, min(9,w*.55),2,1.1,dark)
  inside.box(x,y+d/2-2,z+1.1,min(9,w*.55),2,.18,gold)
  if kind=='Gym':
   for dx in [-w*.28,0,w*.28]:
    for dy in [-d*.22,d*.10]:
     inside.round(x+dx,y+dy,z+.2,2,3,.18,.4,rubber)
     inside.box(x+dx,y+dy,z+.38,1.3,2.5,.35,dark)
     inside.box(x+dx,y+dy+1,z+.73,1.3,.15,1.1,mint)
  elif kind in ('Station','Mall','Office'):
   # Retail counters, wayfinding columns, benches and a broad central aisle.
   for dx in [-w*.32,w*.32]:
    for dy in [-d*.23,0,d*.22]:
     inside.round(x+dx,y+dy,z+.2,8,6,.16,1.1,walk)
     inside.box(x+dx,y+dy+1.7,z+.36,6,1.5,1.1,wood)
     inside.box(x+dx,y+dy+1.7,z+1.46,6.2,1.7,.15,cream)
     inside.box(x+dx,y+dy+2,z+1.61,.8,.35,.6,dark)
   for dy in [-d*.32,0,d*.32]:
    for dx in [-w*.16,w*.16]:
     inside.cyl(x+dx,y+dy,z+.2,.32,4.4,pale,12)
  else:
   for dx in [-w*.27,w*.27]:
    for dy in [-d*.2,0,d*.2]:
     inside.cyl(x+dx,y+dy,z+.2,.2,.75,dark,8); inside.cyl(x+dx,y+dy,z+.95,1.05,.16,cream,16)
     for off in [-1.5,1.5]:
      inside.box(x+dx+off,y+dy,z+.55,.65,.7,.15,wood); inside.box(x+dx+off,y+dy+.3,z+.7,.65,.12,.7,wood)
  if kind in ('Hotel','Resort','Cafe','Restaurant','Community','Culture'):
   # Lounge groups flank the entry aisle.
   for dx in [-w*.18,w*.18]:
    for dy in [-d*.16,d*.15]:
     xx=x+dx; yy=y+dy
     inside.round(xx,yy,z+.22,5,4,.035,.7,lilac if kind=='Culture' else walk)
     inside.round(xx,yy+1.15,z+.28,3.2,1.05,.44,.2,wood)
     inside.round(xx,yy+1.52,z+.65,3.2,.30,.80,.14,mint)
     for side in [-1,1]:
      inside.round(xx+side*1.5,yy+1.15,z+.65,.22,1.0,.45,.1,mint)
     for ox in [-.95,0,.95]: inside.round(xx+ox,yy+1.12,z+.72,.85,.8,.18,.12,cream)
     inside.cyl(xx,yy-.35,z+.28,.32,.40,dark,12)
     inside.round(xx,yy-.35,z+.68,1.65,1.05,.13,.35,wood)
     inside.cyl(xx+.35,yy-.35,z+.81,.12,.25,gold,10)
   if kind in ('Hotel','Resort'):
    # A freestanding reception wall defines a smaller lobby within the hall.
    inside.round(x,y+3,z+.2,19,1.1,3.9,.5,pale)
    for dx in range(-9,10): inside.box(x+dx,y+2.40,z+.35,.15,.20,3.5,wood)
    inside.round(x,y+1.8,z+.2,9,1.5,1.05,.45,dark)
    inside.round(x,y+1.8,z+1.25,9.3,1.7,.14,.45,gold)
    label('FITWORLD '+kind.upper(),x,y+2.26,z+2.45,C['Interiors'],.65)
  for s in [-1,1]:
   inside.cyl(x+s*(w/2-2),y+d/2-2,z+.2,.65,.65,cream); inside.ell(x+s*(w/2-2),y+d/2-2,z+1.5,.8,.8,1,leaf)
  # Floor inlays, pendant lights, wall slats and a lit reception backdrop.
  for dx in [-w*.12,w*.12]: inside.box(x+dx,y,z+.205,.14,d-2,.025,gold)
  for dx in range(-int(w/2)+2,int(w/2)-1,2):
   inside.box(x+dx,y+d/2-.67,z+.3,.18,.2,3.8,wood)
  inside.box(x,y+d/2-.85,z+2.5,9,.18,1.25,mint)
  for dx in [-w*.30,0,w*.30]:
   for dy in [-d*.25,0,d*.25]:
    inside.round(x+dx,y+dy,z+4.38,2.7,1.2,.12,.4,light)
  for dx in [-w*.23,w*.23]:
   ld=bpy.data.lights.new(kind+' | ceiling','AREA'); ld.energy=8500; ld.shape='DISK'; ld.size=10; ld.color=(1,.84,.67)
   lo=bpy.data.objects.new(kind+' | ceiling light',ld); C['Lighting'].objects.link(lo); lo.location=(x+dx,y,z+4.3)
  roof=Mesh(); roof.round(x,y,z+4.6,w+1,d+1,.18,2,cream); roof.round(x,y,z+4.78,w+1,d+1,.25,2,dark); roof.round(x,y,z+5.03,w*.6,d*.55,.25,2,glass)
  roof.emit('Roof | '+kind+' | toggle visibility',roofcol)
 def label(text,x,y,z,col,size=1):
  cu=bpy.data.curves.new('Sign '+text,'FONT'); cu.body=text; cu.size=size; cu.align_x='CENTER'; cu.extrude=.015
  ob=bpy.data.objects.new('Sign | '+text,cu); col.objects.link(ob); ob.location=(x,y,z); ob.rotation_euler=(pi/2,0,0); cu.materials.append(mats[light])

 for b in blocks:
  x,y,xx,yy=b['bounds']; cx=(x+xx)/2; cy=(y+yy)/2; district=b['district']; m=Mesh(); inside=Mesh()
  bc=collection(b['id']+' | '+district,C['Buildings']); ic=collection(b['id']+' | '+district,C['Interiors']); rc=collection(b['id']+' | Roofs',ic)
  if district=='Coastal':
   m.round(cx,cy,.26,xx-x-8,yy-y-8,.06,6,grass)
   m.box(426,cy,.33,12,yy-y-6,.08,walk)
   for py in range(int(y+12),int(yy-8),17): palm_at(417,py,.34)
   for dy in [-68,68]:
    ry=cy+dy
    building(m,280,ry,62,54,18 if dy<0 else 27,1 if dy<0 else 4,pale,glass)
    m.round(360,ry,.34,62,47,.20,6,walk)
    m.round(360,ry,.55,45,27,.04,8,pool)
    for px in [338,382]:
     for py in [ry-17,ry+17]: palm_at(px,py,.55)
    for px in [345,357,369]: bench(props,px,ry-20,.55)
   pavilion(m,inside,279,cy,46,38,'Resort',rc)
   for py in [cy-24,cy,cy+24]:
    m.cyl(402,py,.34,.14,2.5,wood,8); m.cyl(402,py,2.84,2.7,.8,coral,12,.45)
  elif district=='Nature':
   m.round(cx,cy,.26,xx-x-9,yy-y-9,.08,8,grass)
   # Irregular lake and a winding pedestrian loop.
   n=64; lake=[(cx+(48+4*sin(3*t)+3*cos(5*t))*cos(t),cy+(35+3*sin(4*t))*sin(t)) for t in [2*pi*k/n for k in range(n)]]
   m.prism(lake,.35,.04,river)
   loop=[(cx+(57+4*sin(3*t))*cos(t),cy+(44+3*sin(4*t))*sin(t)) for t in [2*pi*k/80 for k in range(81)]]
   m.ribbon(loop,2.8,.42,walk)
   for k in range(210):
    tx=R.uniform(x+8,xx-8); ty=R.uniform(y+8,yy-8)
    if abs(tx-cx)>66 or abs(ty-cy)>53:
     if not (b['id']=='42' and ty>465 and abs(tx-cx)<50): tree(tx,ty,.36)
   for k in range(42):
    t=2*pi*k/42; fx=cx+61*cos(t); fy=cy+48*sin(t)
    m.ell(fx,fy,.55,1.1,.8,.42,leaf,8,4)
    m.ell(fx+.25,fy,.84,.4,.45,.23,flower,7,3)
   for k in range(6): bench(props,cx-40+k*16,cy-47,.35)
   for k in range(6): planter(props,cx-44+k*17,cy+45,.35)
  elif district=='Sports':
   if b['id']!='43':
    m.round(cx,cy,.27,210,200,.12,12,rubber); m.round(cx,cy,.40,195,185,.04,10,lawn)
    for dx in [-45,45]:
     for dy in [-45,45]:
      m.box(cx+dx,cy+dy,.46,65,62,.03,mint if dy>0 else coral)
      for sx in [-1,1]: m.box(cx+dx+sx*29,cy+dy,.50,.3,56,.02,white)
      for sy in [-1,1]: m.box(cx+dx,cy+dy+sy*28,.50,58,.3,.02,white)
      m.box(cx+dx,cy+dy,.50,.3,56,.02,white); m.ring(cx+dx,cy+dy,.53,8,.3,white)
      if dx<0 and dy<0:
       # Tennis net, posts and service lines.
       for sx in [-1,1]: m.cyl(cx+dx+sx*28,cy+dy,.52,.15,1.2,dark,8)
       m.box(cx+dx,cy+dy,1.35,56,.06,.28,white)
       for sy in [-1,1]: m.box(cx+dx,cy+dy+sy*13,.53,45,.22,.02,white)
      elif dx>0 and dy<0:
       # Basketball hoops.
       for sy in [-1,1]:
        m.cyl(cx+dx,cy+dy+sy*26,.52,.2,3.3,dark,8)
        m.box(cx+dx,cy+dy+sy*26,3.1,2.1,.15,1.2,cream)
        m.ring(cx+dx,cy+dy+sy*24.8,3.3,.46,.09,coral,20)
      elif dy>0:
       for sy in [-1,1]:
        m.box(cx+dx,cy+dy+sy*24,.53,16,.22,.02,white)
        for sx in [-1,1]: m.box(cx+dx+sx*8,cy+dy+sy*26,.53,.22,5,.02,white)
    ellipse_ring(m,cx,cy,.55,105,100,99,94,.04,rubber,64)
    ellipse_ring(m,cx,cy,.60,103,98,102.7,97.7,.02,white,64)
    pavilion(m,inside,cx,cy-125,45,27,'Gym',rc)
   for k in range(8): tree(x+12+k*32,y+14)
  elif district=='Social' and b['id']=='41':
   # Outdoor event square with stage, seating islands and chess tables.
   m.round(cx,cy,.27,230,225,.15,16,walk)
   m.round(cx,cy+72,.43,80,35,1.1,5,dark)
   m.round(cx,cy+72,8,85,40,.6,5,mint)
   for dx in [-36,36]:
    for dy in [-14,14]: m.cyl(cx+dx,cy+72+dy,1.53,.45,6.5,dark,10)
   for dx in [-72,-36,36,72]:
    for dy in [-65,-25,15]:
     m.cyl(cx+dx,cy+dy,.43,.35,.75,dark,8); m.box(cx+dx,cy+dy,1.18,2,2,.18,wood)
     for u in range(4):
      for v in range(4): m.box(cx+dx-.75+u*.5,cy+dy-.75+v*.5,1.36,.49,.49,.025,cream if (u+v)%2 else dark)
     bench(props,cx+dx,cy+dy-2,.43)
   for dy in range(-95,100,23): tree(cx-108,cy+dy,.43); tree(cx+108,cy+dy,.43)
  else:
   # Local access lanes and pedestrian links connect parcels within each block.
   for off in [-46,46]:
    if district=='Residential':
     m.box(cx+off,cy,.265,6,yy-y,.045,road); m.box(cx,cy+off,.27,xx-x,6,.045,road)
     for t in range(-125,126,10):
      m.box(cx+off,cy+t,.32,.12,3,.015,white); m.box(cx+t,cy+off,.325,3,.12,.015,white)
    else:
     m.box(cx+off,cy,.265,3,yy-y,.035,walk); m.box(cx,cy+off,.27,xx-x,3,.035,walk)
   # Nine parcels per block, with distinct rooflines and programmed interiors.
   for row in range(3):
    for col in range(3):
     bx=cx+(col-1)*92; by=cy+(row-1)*92
     if district=='Downtown' and b['id']=='32' and row==1 and col==1: continue
     special=None
     if row==0 and col==1:
      special={'Downtown':'Hotel','Residential':'Community','Commercial':'Mall','Social':'Cafe'}[district]
      if district=='Downtown' and b['id']=='22': special='Station'
     if district=='Commercial' and row==2 and col==1: special='Restaurant'
     if district=='Downtown' and row==2 and col==0: special='Office'
     if district=='Social' and row==2 and col==2: special='Culture'
     if special:
      pavilion(m,inside,bx,by,62,56,special,rc); label(special.upper(),bx,by-28.2,4.15,ic,1.1)
     else:
      if district=='Downtown': h=R.uniform(32,94); style=R.choice([1,2,3,4]); wall=R.choice([concrete,pale,mint]); gl=R.choice([glass,blueglass])
      elif district=='Residential' and (row+col)%3!=0:
       for u in [-20,20]:
        for v in [-20,20]: house(m,bx+u,by+v,R.randrange(24))
       continue
      elif district=='Commercial' and (row+col)%2==0:
       for u in [-21,0,21]: shop(m,bx+u,by,R.randrange(20))
       continue
      elif district=='Residential': h=R.uniform(12,35); style=R.choice([0,1,4]); wall=R.choice(palette); gl=R.choice([glass,warmglass])
      elif district=='Commercial': h=R.uniform(9,24); style=R.choice([1,2,3]); wall=R.choice([coral,mint,lilac,cream]); gl=warmglass
      else: h=R.uniform(5,13); style=R.choice([0,2,4]); wall=R.choice(palette); gl=glass
      building(m,bx,by,R.uniform(51,65),R.uniform(49,64),h,style,wall,gl)
     tree(bx-37,by-36); tree(bx+37,by+35)
     if row==0: bench(props,bx-19,by-38,.28)
  m.emit(b['id']+' | '+district+' | Architecture and grounds',bc); inside.emit(b['id']+' | Furnished interiors',ic)

 # Landmark plaza and observation tower
 a=Mesh(); x,y=-265,70
 a.cyl(x,y,.27,41,.22,walk,64); a.ring(x,y,.51,37,1,white,64); a.ring(x,y,.52,30,.6,gold,64)
 a.cyl(x,y,.5,14,3,pale,32); a.cyl(x,y,3.5,10,4,dark,24,8)
 for k in range(18):
  z=7.5+k*4.5; rad=7.5-k*.19
  a.cyl(x,y,z,rad,4.15,glass if k%3 else blueglass,24,rad-.16)
  a.cyl(x,y,z+4.15,rad+.45,.35,pale,24)
 a.cyl(x,y,88.5,5,4,dark,24,12); a.cyl(x,y,92.5,12,5.4,glass,32,11)
 a.cyl(x,y,97.9,12,.65,gold,32); a.cyl(x,y,98.55,11,4,mint,32,3)
 a.cyl(x,y,102.5,.5,10,dark,10,.08)
 for k in range(12):
  t=2*pi*k/12; tree(x+34*cos(t),y+34*sin(t),.5)
  bench(props,x+27*cos(t),y+27*sin(t),.5)
 a.emit('Aster Spire | observation tower',C['Landmarks'])
 label('FITWORLD',x,y-14,4.2,C['Landmarks'],1.8)
 # Elevated glazed pedestrian bridge, with piers and railings
 a=Mesh(); bx,by=-185,14
 a.box(bx,by,8,115,5,.6,pale)
 for dx in range(-50,51,25): a.box(bx+dx,by,.25,1.1,1.1,7.75,concrete)
 for s in [-1,1]:
  a.box(bx,by+s*2.3,8.6,115,.15,1.1,glass)
  a.box(bx,by+s*2.3,9.7,115,.2,.15,dark)
 a.emit('Aster Walk | elevated connection',C['Landmarks'])
 # Stadium: concentric elliptical seating and open central pitch
 a=Mesh(); x,y=45,390
 a.round(x,y,.27,240,240,.2,12,walk); a.round(x,y,.48,195,147,.12,12,lawn)
 for k in range(8): ellipse_ring(a,x,y,.6+k*1.15,95-k*.5,71-k*.5,65+k*2.7,43+k*2.8,1.15,coral if k%2 else cream)
 ellipse_ring(a,x,y,10,97,73,82,57,1.2,mint)
 a.box(x,y,.65,110,65,.08,lawn)
 for k in range(10): a.box(x-49.5+k*11,y,.74,11,64,.02,grass if k%2 else lawn)
 for s in [-1,1]:
  a.box(x+s*52,y,.77,.35,60,.02,white); a.box(x,y+s*30,.77,104,.35,.02,white)
 a.box(x,y,.78,.35,60,.02,white); a.ring(x,y,.81,9,.35,white)
 for t in range(16):
  q=2*pi*t/16; a.cyl(x+94*cos(q),y+70*sin(q),.6,.65,10,dark,8)
 a.emit('FitWorld Arena | stadium',C['Landmarks'])
 # Park waterfall: terraced rock face, cascading water sheets and plunge pool
 a=Mesh(); x,y=-265,495
 a.round(x,y-23,.46,95,45,.08,18,river)
 for level in range(4):
  z=level*6; yy=y+level*3
  for k in range(9-level):
   xx=x+(k-(8-level)/2)*8
   a.ell(xx+R.uniform(-2,2),yy+R.uniform(-1,1),z+3,R.uniform(6,9),7,R.uniform(4,5.5),rock,12,7)
  # Sloping, rippled sheets run in front of the rock face.
  for left,right in [(-13,-6.8),(-6.1,3.8),(4.5,12.5)]:
   vs=[(x+left+(right-left)*k/8,yy-9+t*2+.34*sin(k*1.9+t*2),z+.7+t*6.7) for t in [0,.25,.5,.75,1] for k in range(9)]
   a.poly(vs,[(j*9+k,j*9+k+1,(j+1)*9+k+1,(j+1)*9+k) for j in range(4) for k in range(8)],cascade)
  for k in range(20):
   xx=x+R.uniform(-12,12); zz=z+R.uniform(.6,1.2)
   a.ell(xx,yy-R.uniform(8.7,10),zz,R.uniform(.25,1.0),.5,R.uniform(.15,.48),foam,8,4)
  for k in range(7): tree(x-30+k*10,yy+2,z+6)
 a.ell(x,y-8,.7,15,3,.4,foam,20,4)
 for k in range(8): a.ring(x+R.uniform(-25,25),y-25+R.uniform(-10,10),.57,R.uniform(1,3),.12,foam,20)
 a.emit('Verdant Falls | terraced cascade',C['Landmarks'])
 # A winding river through the northern green belt, with stone footbridges
 a=Mesh(); path=[(xx,648+20*sin(xx/95)) for xx in range(-715,451,8)]
 a.ribbon(path,27,.36,sand); a.ribbon(path,22,.39,river)
 for xx in [-560,-275,55,355]:
  yy=648+20*sin(xx/95); a.round(xx,yy,.55,5,33,.65,2,wood)
  for s in [-1,1]:
   a.box(xx+s*2.3,yy,1.2,.16,33,.8,wood)
 a.emit('Northwater | river and footbridges',C['Water'])
 # Coast: marina docks, lighthouse, resort terraces and boats
 a=Mesh(); x,y=478,455
 a.cyl(x,y,-.4,11,1.3,rock,20); a.cyl(x,y,.9,5,1.2,pale,20)
 for k in range(6): a.cyl(x,y,2.1+k*3.2,3.8-k*.32,3.2,cream if k%2==0 else coral,20,3.5-k*.32)
 a.cyl(x,y,21.3,3.3,.5,dark,20); a.cyl(x,y,21.8,2.5,3.3,light,16); a.cyl(x,y,25.1,3.2,2.1,mint,20,.1)
 for yy in [-560,-275,45,355]:
  a.round(421,yy,.28,38,35,.38,4,walk); a.round(421,yy,.66,30,26,.2,3,wood)
  for dx in [-10,10]:
   for dy in [-8,8]: a.cyl(421+dx,yy+dy,.86,.2,3.5,wood,8)
  a.round(421,yy,4.3,27,22,.6,5,cream)
  for dy in [-5,5]: bench(props,421,yy+dy,.9)
 for yy in [-300,-245]:
  a.box(498,yy,.05,58,4,.55,wood)
  for xx in [475,490,505,520]: a.cyl(xx,yy,-.8,.45,1.8,dark,8)
  for xx in [492,511,524]:
   by=yy+9
   hull=[(xx-2,by-5),(xx+2,by-5),(xx+2,by+2),(xx,by+6),(xx-2,by+2)]
   a.prism(hull,.0,1.1,cream); a.round(xx,by-1,1.1,2.6,4.6,1.1,.8,glass)
   a.cyl(xx,by,2.2,.12,7,dark,8,.05)
   a.poly([(xx,by,8.8),(xx,by,2.8),(xx,by+4.3,2.8)],[(0,1,2)],cream)
 # A pedestrian bridge crosses the coastal road to the marina.
 a.box(467,-275,5.2,45,4,.5,pale)
 for xx in [446,487]: a.box(xx,-275,.15,1.0,3,5.05,concrete)
 for sy in [-1,1]:
  a.box(467,-275+sy*1.9,5.7,45,.14,1.05,glass)
  a.box(467,-275+sy*1.9,6.75,45,.18,.12,dark)
 for k in range(24):
  z=(k+1)*.22
  a.box(435+k*.46,-275,.34,.47,4,z,walk)
 a.emit('Seabright | lighthouse, beach shelters and marina',C['Landmarks'])
 # Linked vehicle models, built in local coordinates with wheels on the ground
 def wheel(m,x,y,z,r):
  n=10; vs=[(x+r*cos(2*pi*k/n),yy,z+r*sin(2*pi*k/n)) for yy in [y-.12,y+.12] for k in range(n)]
  m.poly(vs,[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(k,(k+1)%n,(k+1)%n+n,k+n) for k in range(n)],dark)
 vehicle_data=[]
 specs=[('Car',4.4,1.9,mint),('Sport',4.1,2,coral),('Taxi',4.6,2,gold),('Bus',10,2.5,mint),('Truck',7,2.4,concrete),('Motorbike',2.1,.7,coral),('Bicycle',1.9,.6,cream),('EV',4.5,1.9,blueglass),('Ambulance',5.5,2.2,cream),('Fire engine',7.5,2.5,coral),('Police',4.8,2,blueglass)]
 for name,l,w,mat in specs:
  a=Mesh()
  if name in ('Motorbike','Bicycle'):
   for xx in [-l*.34,l*.34]: wheel(a,xx,0,.45,.43)
   a.box(0,0,.45,l*.65,.17,.35,mat); a.box(-.15,0,.85,.6,.35,.12,dark)
   a.box(l*.3,0,.75,.12,.5,.6,dark)
  else:
   large=name in ('Bus','Truck','Ambulance','Fire engine'); h=2.3 if large else .9
   a.round(0,0,.42,l,w,h,.35,mat)
   if large:
    a.round(-l*.10,0,1.1,l*.76,w*.96,2.15,.3,mat)
    a.box(-l*.1,-w*.49,2.0,l*.68,.07,.85,glass); a.box(-l*.1,w*.49,2,l*.68,.07,.85,glass)
   else:
    a.round(-.2,0,1.27,l*.55,w*.88,.7,.35,glass)
    a.round(-.2,0,1.97,l*.50,w*.83,.13,.3,mat)
   for xx in [-l*.32,l*.32]:
    for yy in [-w*.49,w*.49]: wheel(a,xx,yy,.47,.43 if not large else .52)
   for yy in [-w*.29,w*.29]: a.box(l/2+.01,yy,.77,.08,.4,.25,light)
   if name in ('Taxi','Police','Ambulance','Fire engine'): a.box(0,0,2.12,.65,.45,.23,light)
  ob=a.emit(name+' source',C['Vehicles']); vehicle_data.append(ob.data); bpy.data.objects.remove(ob,do_unlink=True)
 for x in XROADS:
  for y in range(-680,701,75):
   if min(abs(y-v) for v in YROADS)>22:
    inst(R.choice(vehicle_data),'Traffic | north-south',x+R.choice([-6,6]),y,.1,C['Vehicles'],rot=pi/2 if R.random()<.5 else -pi/2)
 for y in YROADS:
  for x in range(-680,441,77):
   if min(abs(x-v) for v in XROADS)>22:
    inst(R.choice(vehicle_data),'Traffic | east-west',x,y+R.choice([-6,6]),.11,C['Vehicles'],rot=0 if R.random()<.5 else pi)
 # Bus shelters and charging bays at transit stops.
 stops=Mesh()
 for x,y in [(-405,-250),(-95,65),(215,-250),(-405,400),(445,60)]:
  stops.round(x,y,.28,5,12,.16,1.2,walk)
  for dy in [-4,4]: stops.cyl(x+1.6,y+dy,.44,.14,3.3,dark,8)
  stops.box(x+1.6,y,.65,.14,8,2.8,glass); stops.round(x,y,3.74,5,11,.30,1,dark)
  bench(stops,x,y,.44)
 stops.emit('Transit | shelters',C['Props'])
 junction=Mesh()
 for x,y in [(-420,230),(200,-410)]:
  junction.cyl(x,y,.10,6.2,.3,pale,32); junction.cyl(x,y,.4,5.6,.13,grass,32)
  for k in range(8):
   t=2*pi*k/8; junction.ell(x+3.8*cos(t),y+3.8*sin(t),.8,.8,.8,.5,flower,8,4)
 for x,y in [(-420,-90),(-110,230),(200,-90),(465,-410)]:
  for sx in [-1,1]:
   for sy in [-1,1]:
    xx=x+sx*12; yy=y+sy*12
    junction.cyl(xx,yy,.15,.15,4.2,dark,8); junction.box(xx,yy,3.35,.55,.55,1.15,dark)
    junction.box(xx,yy-.29,3.55,.30,.06,.25,mint)
 junction.emit('Junctions | islands and signals',C['Roads'])
 # Covered park road with an open arched portal at each end.
 tunnel=Mesh(); tx=-110; ty=375; length=66
 for k in range(20):
  t0=pi*k/20; t1=pi*(k+1)/20
  v=[(tx+r*cos(t),yy,.12+r*.56*sin(t)) for yy in [ty-length/2,ty+length/2] for r,t in [(10.8,t0),(10.8,t1),(11.6,t1),(11.6,t0)]]
  tunnel.poly(v,[(0,1,5,4),(2,3,7,6),(0,3,2,1),(4,5,6,7)],concrete)
 for yy in range(ty-28,ty+29,7):
  for dx in [-5,5]: tunnel.box(tx+dx,yy,5.15,1.2,3,.12,light)
 tunnel.emit('Park tunnel | vaulted road passage',C['Roads'])
 # An elevated road crosses the southern junction on graded approaches.
 fly=Mesh(); fx=-420; fy=-410
 for k in range(30):
  y0=fy-95+k*190/30; y1=fy-95+(k+1)*190/30
  def level(yy): return .11+7.0*min(1,max(0,(95-abs(yy-fy))/60))
  z0=level(y0); z1=level(y1)
  fly.poly([(fx+dx,yy,zz) for yy,zz in [(y0,z0),(y1,z1)] for dx in [-7,7]],[(0,1,3,2)],road)
  for dx in [-7,7]:
   fly.poly([(fx+dx,y0,z0),(fx+dx,y1,z1),(fx+dx,y1,z1+.85),(fx+dx,y0,z0+.85)],[(0,1,2,3)],pale)
 for yy in [fy-29,fy+29]: fly.box(fx,yy,.1,2,2,7,concrete)
 fly.emit('South viaduct | graded approaches',C['Roads'])
 # A portable library of the linked sources used throughout the scene.
 lib=bpy.data.collections.new('FitWorld | linked asset sources')
 lib_objects=[]
 for name,data in [(f'Tree {i+1}',d) for i,d in enumerate(trees)]+[('Palm',palm)]+[(s[0],d) for s,d in zip(specs,vehicle_data)]:
  ob=bpy.data.objects.new(name,data); lib.objects.link(ob); ob.asset_mark(); lib_objects.append(ob)
 bpy.data.libraries.write(str(OUT/'FitWorld_Assets'/'FitWorld_Library.blend'),{lib},fake_user=True,compress=True)
 for ob in lib_objects: bpy.data.objects.remove(ob,do_unlink=True)
 bpy.data.collections.remove(lib)
 props.emit('Street furniture | lamps, seating and flower beds',C['Props'])
 # Named route curves and spawn markers for downstream game integration
 def route(name,pts):
  cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.resolution_u=1; cu.bevel_depth=0
  sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
  for p,(x,y) in zip(sp.points,pts): p.co=(x,y,.15,1)
  ob=bpy.data.objects.new(name,cu); C['Gameplay Areas'].objects.link(ob); ob.hide_render=True
 for x in XROADS: route('Route | N-S | '+str(x),[(x-6,-725),(x-6,725)])
 for y in YROADS: route('Route | E-W | '+str(y),[(-730,y+6),(460,y+6)])
 for b in blocks:
  x,y,xx,yy=b['bounds']; ob=bpy.data.objects.new('Area | '+b['id']+' | '+b['district'],None)
  C['Gameplay Areas'].objects.link(ob); ob.location=((x+xx)/2,(y+yy)/2,0); ob.empty_display_type='CIRCLE'; ob.empty_display_size=12
 # Daylight and camera rigs
 scene=bpy.context.scene
 world=bpy.data.worlds.new('FitWorld daylight') if not bpy.data.worlds else bpy.data.worlds[0]
 scene.world=world; world.use_nodes=True; world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.48,.69,.88,1)
 world.node_tree.nodes.get('Background').inputs['Strength'].default_value=.55
 nt=world.node_tree; ambient=nt.nodes.get('Background'); output=nt.nodes.get('World Output')
 tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Normal'],sep.inputs[0])
 ab=nt.nodes.new('ShaderNodeMath'); ab.operation='ABSOLUTE'; nt.links.new(sep.outputs['Z'],ab.inputs[0])
 sky=nt.nodes.new('ShaderNodeValToRGB'); sky.color_ramp.elements[0].position=0; sky.color_ramp.elements[0].color=(.55,.74,.88,1)
 sky.color_ramp.elements[1].position=.72; sky.color_ramp.elements[1].color=(.09,.32,.62,1); nt.links.new(ab.outputs[0],sky.inputs[0])
 skybg=nt.nodes.new('ShaderNodeBackground'); nt.links.new(sky.outputs[0],skybg.inputs['Color']); skybg.inputs['Strength'].default_value=.85
 path=nt.nodes.new('ShaderNodeLightPath'); mix=nt.nodes.new('ShaderNodeMixShader'); nt.links.new(path.outputs['Is Camera Ray'],mix.inputs[0])
 nt.links.new(ambient.outputs[0],mix.inputs[1]); nt.links.new(skybg.outputs[0],mix.inputs[2]); nt.links.new(mix.outputs[0],output.inputs['Surface'])
 sun=bpy.data.lights.new('Sun | late morning','SUN'); sun.energy=3.2; sun.angle=.06
 ob=bpy.data.objects.new('Sun | late morning',sun); C['Lighting'].objects.link(ob); ob.rotation_euler=(.55,-.6,-.5)
 def camera(name,loc,target,lens=40,ortho=None):
  data=bpy.data.cameras.new(name); ob=bpy.data.objects.new(name,data); C['Cameras'].objects.link(ob); ob.location=loc
  ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler(); data.lens=lens; data.clip_end=12000
  if ortho: data.type='ORTHO'; data.ortho_scale=ortho
  return ob
 cams={
  'Map_Overview':camera('01 | Map overview',(1700,-1900,2300),(-20,0,0),ortho=2450),
  'Street_View':camera('02 | Street view',(-420,-155,3.2),(-405,55,13),30),
  'Interior_View':camera('03 | Interior view',(-275,-42,2.1),(-260,-8,1.7),25),
  'Coastal_View':camera('04 | Coastal view',(620,-270,48),(360,-270,4),34),
  'Park_View':camera('05 | Park and falls',(-185,385,34),(-265,495,11),34),
  'Third_Person':camera('06 | Third person',(-410,-55,3.5),(-400,0,2.5),32)}
 scene.camera=cams['Map_Overview']; scene.render.engine='CYCLES' if os.getenv('FITWORLD_CYCLES') else 'BLENDER_EEVEE'
 if scene.render.engine=='CYCLES': scene.cycles.samples=12
 scene.render.resolution_x=1400; scene.render.resolution_y=1000; scene.render.resolution_percentage=100
 scene.view_settings.view_transform='AgX'; scene.view_settings.look='AgX - Medium High Contrast'
 scene.render.image_settings.file_format='PNG'; scene.render.film_transparent=False
 scene.unit_settings.system='METRIC'
 scene['FitWorld']='1.6 km stylized city | procedural environment'
 scene['Camera guide']='Choose a camera in Cameras. Toggle roof collections under Interiors to inspect rooms.'
 # Save in a useful overview camera view
 for screen in bpy.data.screens:
  for area in screen.areas:
   if area.type=='VIEW_3D': area.spaces.active.region_3d.view_perspective='CAMERA'
 bpy.context.preferences.filepaths.save_version=0
 bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'FitWorld_Master.blend'),compress=True)

if not args.no_render:
 scene=bpy.context.scene
 for name in ['Map_Overview','Street_View','Interior_View','Coastal_View','Park_View','Third_Person']:
  cam=next(o for o in bpy.data.objects if o.type=='CAMERA' and o.name.startswith({'Map_Overview':'01','Street_View':'02','Interior_View':'03','Coastal_View':'04','Park_View':'05','Third_Person':'06'}[name]))
  scene.camera=cam; scene.render.filepath=str(OUT/('FitWorld_'+name+'.png'))
  bpy.ops.render.render(write_still=True)

