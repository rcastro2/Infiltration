class Block{
  constructor(x,y,z,color="white",type="static-body"){
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("height",3);
    this.obj.setAttribute("repeat","2 2");
    this.obj.setAttribute(type,"");
    this.obj.setAttribute("color",color);
    this.obj.setAttribute("src","#texture");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.removable = false;
    scene.append(this.obj);
    this.obj.addEventListener("mouseenter",()=>{
		  activeblock = this;
    })
  }
}
class Construction{
  constructor(x,y,z,color="white",type="static-body"){
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("height",2);
    this.obj.setAttribute(type,"");
    this.obj.setAttribute("color",color);
    this.obj.setAttribute("src","#construction");
    this.obj.setAttribute("position",{x:x,y:y+0.5,z:z});
    this.removable = false;
    scene.append(this.obj);
    this.obj.addEventListener("mouseenter",()=>{
		  activeblock = this;
    })
  }
}

class Powercell{
  constructor(x,y,z,color="white",type="static-body"){
    this.visible = true;
    this.y = y;
    this.dy = 0.001;
    this.obj = document.createElement("a-cylinder");
    this.obj.setAttribute("radius",0.2);
    this.obj.setAttribute("color",color);
    this.obj.setAttribute("src","#energy");
    this.obj.setAttribute("position",{x:x,y:y+0.5,z:z});
    this.obj.object3D.rotation.z = Math.PI/8;
    scene.append(this.obj);
  }
  float(){
    this.y += this.dy;
    if(this.y > 1 || this.y < 0.75){
      this.dy = -this.dy;
    }
    this.obj.object3D.position.y = this.y;
    this.obj.object3D.rotation.y += 0.01;

  }
}