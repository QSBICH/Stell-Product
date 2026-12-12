function 创建(){
var a1=Packages.mindustry.ai.types.GroundAI;
var a2=Packages.mindustry.Vars;
var a3=Packages.mindustry.gen.Groups;
var a4=Packages.mindustry.core.GameState;
return prov(()=>new JavaAdapter(a1,{
retreating:false,scanTimer:0,enemyX:0,
enemyY:0,foundEnemy:false,
updateMovement(){
var unit=this.unit;
if(unit==null||unit.dead){this.super$updateMovement();return;}
if(!this.retreating&&unit.health<unit.maxHealth*0.6)this.retreating=true;
if(unit.health>=unit.maxHealth*0.7)this.retreating=false;
if(!this.retreating){this.super$updateMovement();return;}
this.scanTimer-=Packages.arc.util.Time.delta;
if(this.scanTimer<=0){
this.scanTimer=10;this.foundEnemy=false;
var b1=999999999;
a3.unit.each(other=>{
if(other.team!=unit.team&&other.isValid()&&!other.dead){
var dx=unit.x-other.x,dy=unit.y-other.y,dst=dx*dx+dy*dy;
if(dst<b1){b1=dst;this.enemyX=other.x;this.enemyY=other.y;this.foundEnemy=true;}
}
});
a3.build.each(other=>{
if(other.team!=unit.team&&other.isValid()){
var dx=unit.x-other.x,dy=unit.y-other.y,dst=dx*dx+dy*dy;
if(dst<b1){b1=dst;this.enemyX=other.x;this.enemyY=other.y;this.foundEnemy=true;}
}
});
}
var limit=a2.tilesize*60;
if(!this.foundEnemy)this.vec.setZero();
else{
var dx=unit.x-this.enemyX,dy=unit.y-this.enemyY;
var dst=Math.sqrt(dx*dx+dy*dy);
if(dst>=limit||dst<0.001)this.vec.setZero();
else this.vec.set(dx/dst*this.prefSpeed(),dy/dst*this.prefSpeed());
}

unit.movePref(this.vec);this.faceTarget();
}
}));
}
exports.创建=创建;