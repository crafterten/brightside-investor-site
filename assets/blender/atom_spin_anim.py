# Renders the hero atom spin frames from Downloads/atom/source/atom_logo_rebuilt.blend.
# Run: OUT=<dir> RES=768 blender -b atom_logo_rebuilt.blend -P atom_spin_anim.py, then encode to public/hero/atom-spin/*.webp.
import bpy, json, math, os, sys
from mathutils import Vector, Matrix
sc=bpy.context.scene
info=[(Vector(c),Vector(n),R,t) for c,n,R,t in json.loads(sc["ring_info"])]
ctr=info[0][0]
print("rings",[(round(R,3)) for c,n,R,t in info])
def dring(q,r):
    c,n,R,t=r; d=q-c; h=d.dot(n); pl=(d-n*h).length
    return abs(((pl-R)**2+h*h)**0.5 - t)
people=[o for o in bpy.data.objects if o.name.startswith("Person_")]
base={o.name:o.matrix_world.copy() for o in people+[bpy.data.objects["Atom"]]}
ringof={}
for o in people:
    p=o.matrix_world.translation
    ringof[o.name]=min(range(len(info)),key=lambda k:dring(p,info[k]))
print(ringof)
cam=sc.camera; vdir=(cam.location-ctr).normalized()
up=Vector((0,0,1))
# outer ring radius in frame units (ortho): R / ortho_scale
Rmax=max(R for c,n,R,t in info); frac=Rmax/cam.data.ortho_scale
S0=float(os.environ.get("S0","0.12"))/frac
print("outer ring frac",round(frac,3),"start scale",round(S0,3))
N=int(os.environ.get("NF","48"))
out=os.environ["OUT"]; os.makedirs(out,exist_ok=True)
sc.render.film_transparent=True; sc.render.resolution_x=sc.render.resolution_y=int(os.environ.get("RES","768"))
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
try: sc.eevee.taa_render_samples=48
except: pass
ease=lambda p:1-(1-p)**3
orbit_turns=[1.25,-1.6,2.0]
only=os.environ.get("ONLY")
for f in range(N+1):
    if only and str(f) not in only.split(","): continue
    p=f/N; e=ease(p)
    s=S0+(1-S0)*e
    spin=-2*math.pi*(1-e)
    G=Matrix.Translation(ctr)@Matrix.Rotation(spin,4,up)@Matrix.Scale(s,4)@Matrix.Translation(-ctr)
    bpy.data.objects["Atom"].matrix_world=G@base["Atom"]
    for o in people:
        k=ringof[o.name]; c,n,R,t=info[k]
        a=orbit_turns[k]*2*math.pi*(1-e)
        O=Matrix.Translation(c)@Matrix.Rotation(a,4,n)@Matrix.Translation(-c)
        o.matrix_world=G@O@base[o.name]
    sc.render.filepath=f"{out}/f{f:03d}.png"
    bpy.ops.render.render(write_still=True)
print("done")
