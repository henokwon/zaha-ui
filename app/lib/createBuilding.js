import * as THREE from 'three';

// Illustrative building, not a representation of a specific property.
export function createBuilding(group) {
  const mats = {
    plaster:new THREE.MeshStandardMaterial({color:0xe7e9df,roughness:.9}), white:new THREE.MeshStandardMaterial({color:0xf7f5e9,roughness:.68}),
    blue:new THREE.MeshStandardMaterial({color:0x507d81,roughness:.72}), accent:new THREE.MeshStandardMaterial({color:0x84483f,roughness:.82}),
    glass:new THREE.MeshPhysicalMaterial({color:0x779da4,metalness:.15,roughness:.16,transparent:true,opacity:.63,side:THREE.DoubleSide}),
    window:new THREE.MeshStandardMaterial({color:0x304f59,metalness:.25,roughness:.24}), metal:new THREE.MeshStandardMaterial({color:0xb8c7c3,metalness:.72,roughness:.28}),
    concrete:new THREE.MeshStandardMaterial({color:0xb2b3a3,roughness:1}), green:new THREE.MeshStandardMaterial({color:0x476b4e,roughness:1}),
    leaf:new THREE.MeshStandardMaterial({color:0x65875b,roughness:1}), pot:new THREE.MeshStandardMaterial({color:0x917761,roughness:.95}),
  };
  const box=(w,h,d,material,x,y,z)=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh};
  box(4.1,5.55,3.05,mats.plaster,0,2.85,0);box(.62,5.95,.18,mats.accent,-1.35,3.08,1.62);
  // Keep the side accent slightly outside the wall, with its ends inside the
  // facade, so the two surfaces do not compete for the same depth pixels.
  box(.18,5.95,3.0,mats.accent,-2.05,3.08,0);
  box(4.35,.18,3.35,mats.white,0,5.7,0);box(3.85,.9,2.95,mats.window,.08,6.2,-.08);box(4.25,.14,3.25,mats.white,0,6.72,-.05);
  for(let j=0;j<7;j++)box(.045,.84,.045,mats.metal,-1.55+j*.52,6.2,1.42);
  box(3.8,.045,.045,mats.metal,.05,6.25,1.44);
  for(let floor=0;floor<5;floor++){
    const y=.3+floor*1.08;
    box(4.32,.13,1.12,mats.white,0,y,1.99);box(4.24,.19,.12,mats.blue,0,y-.1,2.5);box(3.9,.62,.035,mats.glass,.02,y+.42,2.51);box(3.98,.045,.045,mats.metal,.02,y+.77,2.52);
    for(let j=0;j<7;j++)box(.028,.63,.035,mats.metal,-1.91+j*.64,y+.43,2.53);
    for(let j=0;j<3;j++){const x=-.68+j*1.12;box(.94,.75,.035,mats.window,x,y+.58,1.54);box(.025,.75,.05,mats.metal,x,y+.58,1.57);box(.94,.025,.05,mats.metal,x,y+.22,1.57)}
    box(.78,.13,2.85,mats.white,2.43,y,.02);box(.035,.62,2.6,mats.glass,2.8,y+.42,0);box(.05,.045,2.7,mats.metal,2.81,y+.77,0);
    for(let j=0;j<4;j++)box(.04,.63,.03,mats.metal,2.82,y+.43,-1.2+j*.8);
    box(.035,.72,1.05,mats.window,2.07,y+.58,-.45);box(.035,.72,1.05,mats.window,2.07,y+.58,.75);
    if(floor>0){box(.3,.2,.14,mats.white,1.58,y+.3,1.64);box(.22,.1,.02,mats.metal,1.58,y+.3,1.72)}
    const x=floor%2===0?1.55:-1.65;box(.25,.16,.22,mats.pot,x,y+.15,2.17);
    const shrub=new THREE.Mesh(new THREE.IcosahedronGeometry(.17,1),mats.leaf);shrub.position.set(x,y+.33,2.17);shrub.castShadow=true;group.add(shrub);
  }
  box(1.1,1.52,.08,mats.window,-.1,.96,1.6);box(.045,1.52,.1,mats.metal,-.1,.96,1.65);
  const ground=new THREE.Mesh(new THREE.CylinderGeometry(5.3,5.3,.26,64),mats.concrete);ground.position.y=-.2;ground.receiveShadow=true;group.add(ground);
  box(8.3,.025,2.8,mats.concrete,0,-.055,3.55);
  for(let i=-4;i<=4;i++)box(.018,.01,2.65,mats.metal,i*.9,-.035,3.55);
  for(let i=0;i<4;i++)box(8.1,.01,.018,mats.metal,0,-.035,2.35+i*.65);
  box(7.8,.35,.12,mats.white,0,.12,4.85);
  for(const x of [-3.7,3.7]){box(.45,.3,.45,mats.pot,x,.1,3.05);const plant=new THREE.Mesh(new THREE.IcosahedronGeometry(.42,1),mats.green);plant.position.set(x,.55,3.05);plant.castShadow=true;group.add(plant)}
  const label=document.createElement('canvas');label.width=1024;label.height=128;const context=label.getContext('2d');let signTexture;
  if(context){context.fillStyle='#315969';context.font='bold 62px Georgia';context.textAlign='center';context.fillText('THE RESIDENCES',512,88);signTexture=new THREE.CanvasTexture(label);signTexture.colorSpace=THREE.SRGBColorSpace;const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.55,.32),new THREE.MeshBasicMaterial({map:signTexture,transparent:true,depthWrite:false}));sign.position.set(.1,4.68,1.655);group.add(sign)}
  return ()=>{if(signTexture)signTexture.dispose();Object.values(mats).forEach(material=>material.dispose())};
}
