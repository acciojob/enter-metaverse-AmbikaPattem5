//your JS code here. If required.
let status = document.getElementById("status");
let button = document.getElementById("enterBtn");
function changeContent(){
	status.innerHTML = "<h1>Entered Metaverse</h1>"
}
button.addEventListener("click",changeContent)