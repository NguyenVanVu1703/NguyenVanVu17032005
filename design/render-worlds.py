import numpy as np, math, random
from PIL import Image,ImageDraw,ImageFilter
from numba import njit
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'assets'/'skyline'
F=[]
def rgb(c):return tuple(int(c[i:i+2],16)/255 for i in (1,3,5))
def face(v,c):
 v=np.asarray(v,dtype=float)
 for i in range(1,len(v)-1):F.append((np.array([v[0],v[i],v[i+1]]),rgb(c)))
def ring(x,y,z,rx,ry,n,ang=0):return np.array([[x+rx*math.cos(ang+i*2*math.pi/n),y+ry*math.sin(ang+i*2*math.pi/n),z] for i in range(n)])
def loft(rs,c,top=None):
 for a,b in zip(rs,rs[1:]):
  for i in range(len(a)):j=(i+1)%len(a);face([a[i],a[j],b[j],b[i]],c)
 face(rs[-1],top or c);face(rs[0][::-1],c)
def box(x,y,z,w,d,h,c):
 a=np.array([[x-w/2,y-d/2,z],[x+w/2,y-d/2,z],[x+w/2,y+d/2,z],[x-w/2,y+d/2,z]]);loft([a,a+[0,0,h]],c)
def cyl(x,y,z,r,h,c,n=12,r2=None):loft([ring(x,y,z,r,r,n),ring(x,y,z+h,r if r2 is None else r2,r if r2 is None else r2,n)],c)
def ball(x,y,z,rx,ry,rz,c,n=12,m=6):
 rs=[]
 for j in range(m+1):
  t=-math.pi/2+j*math.pi/m;rs.append(ring(x,y,z+rz*math.sin(t),max(.001,rx*math.cos(t)),max(.001,ry*math.cos(t)),n))
 loft(rs,c)
def crystal(x,y,z,r,h,c):loft([ring(x,y,z,r*.65,r*.65,5,.3),ring(x,y,z+h*.65,r,r,5,.3),ring(x+.16*r,y,z+h,.001,.001,5,.3)],c)
def roof(x,y,z,w,d,h,c):
 a=[x-w/2,y-d/2,z];b=[x+w/2,y-d/2,z];cc=[x+w/2,y+d/2,z];dd=[x-w/2,y+d/2,z];e=[x,y-d/2,z+h];f=[x,y+d/2,z+h];face([a,b,e],c);face([dd,f,cc],c);face([a,e,f,dd],c);face([b,cc,f,e],c)
def arch(x,y,z,w,h,d,c,stone):
 # portal frame and dark opening in front of main building
 for side in [-1,1]:
  box(x+side*(w/2+.14),y,z,.30,d,h*.73,c)
  for k in range(3):box(x+side*(w/2+.14),y-d/2-.02,z+.25+k*h*.23,.35,.06,.08,stone)
 roof(x,y,z+h*.72,w+.60,d,.30*h,stone)
 face([(x-w/2,y-.025,z),(x+w/2,y-.025,z),(x+w/2,y-.025,z+h*.72),(x-w/2,y-.025,z+h*.72)],'#242047')
def tree(x,y,z,s,c):
 cyl(x,y,z,.11*s,.95*s,'#76597a',8)
 for dx,dy,zz,rr in [(-.24,0,1,.46),(.25,.07,1.1,.48),(0,.05,1.44,.58)]:ball(x+dx*s,y+dy*s,z+zz*s,rr*s,rr*s,rr*.85*s,c,10,5)
def pine(x,y,z,s,c):
 cyl(x,y,z,.09*s,.9*s,'#716183',6)
 for j in range(3):cyl(x,y,z+(.38+j*.43)*s,(.55-j*.10)*s,.86*s,c,9,.015)
def rail(x,y0,y1,z):
 for y in np.arange(y0,y1,.33):box(x,y,z,.95,.13,.08,'#796787')
 for xx in [-.32,.32]:box(x+xx,(y0+y1)/2,z+.07,.065,y1-y0+.12,.07,'#f5d7ad')
def lamp(x,y,z):
 cyl(x,y,z,.05,1.14,'#705b87',8);box(x,y,z+1.08,.27,.27,.30,'#ffda9c');roof(x,y,z+1.38,.38,.38,.14,'#65577f')
def cart(x,y,z):
 box(x,y,z+.14,.72,.91,.35,'#a8799a');box(x,y,z+.47,.82,1,.07,'#f1c3b1')
 for dx in [-.42,.42]:
  for dy in [-.30,.30]:ball(x+dx,y+dy,z+.15,.10,.16,.16,'#554974',10,5)
 for dx,dy in [(-.2,-.2),(.1,.1),(.23,-.24),(-.14,.28)]:crystal(x+dx,y+dy,z+.53,.14,.25,'#ffcf80')
def island(k):
 global F;F=[];random.seed(k+15)
 ground,rock,edge=[('#92c8b7','#706ca5','#adcbe0'),('#817ab0','#504b88','#a6a6d5'),('#e7b29f','#966c9d','#f6d0ae'),('#b0dce8','#7588bc','#d4f1f1')][k-1]
 a=ring(0,0,0,3.72,3.1,12,.25);b=ring(0,0,-.26,3.9,3.22,12,.25);c=ring(0,0,-.72,3.57,2.95,12,.25);d=ring(.12,.08,-1.18,3.0,2.52,12,.25);e=ring(-.15,.10,-2.03,1.5,1.37,12,.25)
 loft([e,d,c],rock);loft([c,b],edge);loft([b,a],ground)
 for i in range(15):
  t=random.uniform(0,6.28);r=random.uniform(2.7,3.25);ball(r*math.cos(t),r*.79*math.sin(t),.08,.25,.22,.17,edge,7,4)
 rail(0,-2.6,.45,.015);lamp(-.78,-1.8,.02);lamp(1,-.9,.02);cart(0,-1.78,.14)
 if k==1:
  for x,y,s in [(-1.4,1.4,1.2),(.7,1.7,1.45),(1.95,1.5,.95)]:ball(x,y,.7*s,1.45*s,.92*s,1.25*s,'#8baeb8',9,5)
  box(0,.85,0,2.8,1.65,1.82,'#a47b9d');roof(0,.85,1.78,3.20,1.95,.72,'#645f99');arch(0,-.10,0,1.55,1.65,.2,'#d9b4a4','#f2d7b8');box(0,-.23,1.94,.76,.12,.22,'#f5ce99')
  for x,y,s in [(-2.5,-.9,1),(-2.55,.8,1.25),(-1.7,2.15,.9),(2.5,.5,1.1),(2.65,-1.05,.8)]:tree(x,y,0,s,'#e7a3c5' if x<0 else '#91c7bc')
  for x,y in [(-1.8,-1.9),(1.8,-1.8),(2.8,.1)]:crystal(x,y,.02,.21,.58,'#ffd78c')
 elif k==2:
  for x,y,s in [(-1.65,1.25,1.3),(1.6,1.45,1.4),(0,2.1,1.3)]:ball(x,y,.65*s,1.35*s,.85*s,1.5*s,'#59578f',8,5)
  box(0,.75,0,2.75,1.6,1.88,'#7c70ae');roof(0,.75,1.87,3.05,1.85,.81,'#9081bb');arch(0,-.22,0,1.6,1.85,.25,'#ba9acb','#b5dff0')
  for x,y in [(-2.4,-.8),(-1.65,-1.7),(2.45,-.9),(2.5,1),(-2.35,1.15)]:
   for dx,dy,r,h in [(0,0,.34,1.28),(.39,.12,.20,.76),(-.33,-.16,.17,.62)]:crystal(x+dx,y+dy,.02,r,h,'#8de5f1' if dx==0 else '#b4b3f4')
  for x,y in [(1.6,-1.4),(-1.4,.4)]:box(x,y,0,.48,.5,.49,'#b18baf')
 elif k==3:
  for i in range(3):box(0,1.05,i*.15,3.2-i*.36,2.75-i*.35,.15,'#dbac9f')
  box(0,1.55,.45,2.3,1.35,1.55,'#e4baaa');roof(0,1.55,2.0,2.65,1.6,.6,'#c98da1');arch(0,.81,.45,1.1,1.35,.22,'#eccab4','#f6dbb3')
  for x in [-1.32,1.32]:
   for y in [.0,1.7]:
    box(x,y,.35,.56,.56,.18,'#f4cfb3');cyl(x,y,.53,.18,1.28,'#f2c7ad',10);box(x,y,1.81,.52,.52,.18,'#f7d6b8')
  box(0,.06,1.99,3.08,.42,.24,'#f0ceb3')
  for x,y,s in [(-2.65,.4,1.3),(2.4,1.2,1.0)]:
   box(x,y,0,.63,.63,.18,'#d9a2a0');cyl(x,y,.18,.27,s,'#e9bd9e',4,.13);cyl(x,y,s+.18,.14,.31,'#ffdcaa',4,.01)
  for x,y in [(-2.2,-1.5),(2.4,-1.4),(2.9,0)]:crystal(x,y,.01,.23,.50,'#ffd094')
 else:
  box(0,.85,0,2.55,1.9,1.95,'#a6bfe3');box(0,.85,1.95,2.7,2.03,.15,'#d9f1f5');arch(0,-.26,0,1.48,1.55,.21,'#b7d9eb','#e6f6f6')
  for x,y,h,r in [(-1.48,.55,2.2,.59),(1.48,.55,2.2,.59),(-1.0,1.65,2.85,.55),(1.,1.65,2.85,.55),(0,1.18,3.25,.62)]:
   cyl(x,y,0,r,h,'#9ebae0',8);cyl(x,y,h,r*1.13,.13,'#d8edf5',8);cyl(x,y,h+.13,r*1.07,.98,'#8b9bd3',8,.035);crystal(x,y,h+1.10,.09,.22,'#effcff');box(x,y-r-.012,h*.53,.17,.04,.38,'#e6f7ff')
  for x,y,s in [(-2.5,-.6,.9),(-2.7,1.1,1.1),(2.6,.8,1.1),(2.4,-1.1,.8)]:pine(x,y,0,s,'#8bb8d6')
  for x,y in [(-1.8,-1.95),(1.85,-1.85),(2.7,.15)]:crystal(x,y,.01,.25,.75,'#99e4f4')
 return F
@njit(cache=True)
def raster(coords,colors,shcoords,shadow,W,H,shade):
 depth=np.full((H,W),-1e10,np.float32);img=np.zeros((H,W,4),np.uint8)
 for i in range(len(coords)):
  a,b,c=coords[i];den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
  if abs(den)<1e-7:continue
  x0=max(0,int(min(a[0],b[0],c[0])));x1=min(W-1,int(max(a[0],b[0],c[0])+1));y0=max(0,int(min(a[1],b[1],c[1])));y1=min(H-1,int(max(a[1],b[1],c[1])+1))
  for y in range(y0,y1+1):
   for x in range(x0,x1+1):
    u=((b[1]-c[1])*(x+.5-c[0])+(c[0]-b[0])*(y+.5-c[1]))/den;v=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/den;w=1-u-v
    if min(u,v,w)<-0.00001:continue
    z=u*a[2]+v*b[2]+w*c[2]
    if z<=depth[y,x]:continue
    depth[y,x]=z
    if shade:
     p=shcoords[i,0]*u+shcoords[i,1]*v+shcoords[i,2]*w;sx=int(p[0]);sy=int(p[1]);oc=0.;cnt=0.
     for yy in range(sy-1,sy+2):
      for xx in range(sx-1,sx+2):
       if 0<=xx<shadow.shape[1] and 0<=yy<shadow.shape[0]:
        cnt+=1.;oc+=1. if shadow[yy,xx]>p[2]+.055 else 0.
     sh=1-.23*oc/max(1.,cnt)
     for ch in range(3):img[y,x,ch]=int(min(255,max(0,colors[i,ch]*sh*255)))
     img[y,x,3]=255
 return depth,img

def project(v,camera,W,H,scale,center):
 camera=np.array(camera,dtype=float);camera/=np.linalg.norm(camera);right=np.cross([0,0,1],camera);right/=np.linalg.norm(right);up=np.cross(camera,right);q=v-np.array(center);return np.stack([W/2+q@right*scale,H/2-q@up*scale,q@camera],-1)
def render(k):
 fs=island(k);v=np.array([x[0] for x in fs]);base=np.array([x[1] for x in fs]);n=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]);n/=np.maximum(np.linalg.norm(n,axis=1)[:,None],1e-9);light=np.array([-5.,-7.,12.]);light/=np.linalg.norm(light)
 dot=np.maximum(0,n@light);color=np.clip(base*(.70+.34*dot[:,None])+np.array([.055,.043,.095])*(1-dot[:,None]),0,1)
 W,H=1440,940;scale=138;center=(0,0,.85 if k==4 else .25);sc=project(v,light,1000,1000,105,(0,0,0));depth,_=raster(sc,color,sc,np.zeros((1,1),np.float32),1000,1000,False)
 cc=project(v,(8,-13,10),W,H,scale,center);_,im=raster(cc,color,sc,depth,W,H,True)
 top=np.array([[115,115,184],[83,84,155],[168,115,171],[92,125,192]][k-1]);bot=np.array([[247,189,184],[194,166,218],[255,209,172],[190,222,246]][k-1]);Y,X=np.mgrid[0:H,0:W];t=Y/H;bg=top[None,None,:]*(1-t[:,:,None])+bot[None,None,:]*t[:,:,None];glow=np.exp(-((X-W*.70)**2/(W*.38)**2+(Y-H*.30)**2/(H*.43)**2))*.27;bg=bg*(1-glow[:,:,None])+np.array([255,237,219])*glow[:,:,None];back=Image.fromarray(np.uint8(bg),'RGB').convert('RGBA');cloud=Image.new('RGBA',(W,H));draw=ImageDraw.Draw(cloud);random.seed(k)
 for i in range(11):
  x=random.randrange(-150,W);y=random.randrange(50,H-60);sz=random.randrange(45,125)
  for j in range(4):draw.ellipse((x+j*sz*.42,y-(j%2)*sz*.18,x+(j*.42+1)*sz,y+sz*.38),fill=(245,225,244,40))
 back.alpha_composite(cloud.filter(ImageFilter.GaussianBlur(5)));shadow=Image.new('RGBA',(W,H));d=ImageDraw.Draw(shadow);d.ellipse((W*.19,H*.81,W*.81,H*.91),fill=(55,47,107,70));back.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(28)));back.alpha_composite(Image.fromarray(im,'RGBA'));back.convert('RGB').resize((1280,836),Image.Resampling.LANCZOS).save(out/f'world14_{k}.webp',quality=95,method=6);print(k,len(fs),flush=True)
for k in range(1,5):render(k)
