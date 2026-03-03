let player, scene, powercells = [], cellsCollected = 0;
let activeblock, coord, agents;

window.onload = function(){
  scene = document.querySelector("a-scene");
  coord = document.getElementById("coord");
  player = new Player("#rig");
  player.loc = "";

  for(let z = 0; z < maze.length; z++){
    let cols = maze[z].split("");
    for(let x = 0; x < cols.length; x++){
      if(cols[x] == "x"){
        new Block(x-4,0.5,z-4);   
      }else if(cols[x] == "O") {
        new Block(x-4,0.5,z-4,"green");
      }else if(cols[x] == "E") {
        new Block(x-4,0.5,z-4,"red");
      }else if(cols[x] == "W") {
        new Construction(x-4,0.5,z-4,"gray");
      }else if(cols[x] == "K") {
        powercells.push(new Powercell(x-4,0.75,z-4,"cyan"));
      }
    }
  }
  window.addEventListener("keypress",function(e){
      if(e.key == "1"){
		  activeblock.obj.setAttribute("color","white");
      }else if(e.key == "2"){
		  activeblock.obj.setAttribute("color","gold");
	  }
  })
  document.getElementById("startButton").addEventListener("click",function(){
    document.getElementById("startScreenContainer").style.display = "none"
    agents = document.getElementById("missionAgents").value;
    let teamMembers = document.getElementById("teamMembers");
    teamMembers.innerHTML = "";
    agents.split(",").forEach((agent)=>{
      teamMembers.innerHTML += `<span class="lock-hud">&#9762; ${agent}</span>`;
    });
    document.getElementById("codeReminder").innerHTML = `Communication Link: ${communicationLink}`;
    startTimer();
    setTimeout(loop,1000);
  })
}
let loopId, timerInterval;
function loop(){
  for(let p of powercells){
    p.float();
    if(p.visible && distance(p.obj, player.obj)<1 ){
      cellsCollected++;
      p.visible = false;
      p.obj.setAttribute("opacity",0)
      document.getElementById('cells').innerHTML = `&#9762; ${cellsCollected}`
    }
  }
  player.update(); 
  let pos = player.obj.object3D.position
  let loc = `( ${(pos.x + 4).toFixed(0)} , ${(pos.z + 4).toFixed(0)} )`; 

  if(loc == "( 5 , 19 )" && cellsCollected == 4){
    cancelAnimationFrame(loopId);
    clearInterval(timerInterval);
    let endTime = document.getElementById('timer').innerHTML;
    set(ref(db, "/TrackerLocation/" + communicationLink), {
        'loc': player.loc,
        'agents': agents,
        'powercells':cellsCollected,
        'time':endTime
    });

    document.getElementById("missionCode").innerHTML = `<h3>Mission Code</h3>${communicationLink}`
    document.getElementById("finishTime").innerHTML = endTime
    document.getElementById("gameOverContainer").style.display = ""
  }
  if(player.loc != loc){
    player.loc = loc;
    set(ref(db, "/TrackerLocation/" + communicationLink), {
              'loc': player.loc,
              'agents': agents,
              'powercells':cellsCollected
    });
     coord.innerHTML = ` Sector ${loc}`;
  }

  loopId = window.requestAnimationFrame(loop);
}

function startTimer() {
  let startTime = Date.now();

  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const seconds = String(elapsed % 60).padStart(2, '0');

    document.getElementById('timer').innerHTML =
      `&#8986;Time: ${minutes}:${seconds}`;
  }, 1000);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}

function generateCommunicationLink() {
  const chars = 'ACEFHJKLMNPRSTUVWXY';
  const nums = '134579';
  let code = '';
  for (let i = 0; i < 2; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  for (let i = 0; i < 4; i++) {
    code += nums[Math.floor(Math.random() * nums.length)];
  }
  return code;
}