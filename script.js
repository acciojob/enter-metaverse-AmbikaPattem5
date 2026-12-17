//your JS code here. If required.
let status = document.getElementById("status");
let button = document.getElementById("enterBtn");
function changeContent(){
	status.textContent = "Entered Metaverse"
}
button.addEventListener("click",changeContent)