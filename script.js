//your JS code here. If required.
let status = document.getElementById("status");
let button = document.getElementById("enterBtn");
function changeContent(){
	let heading = document.createElement("h1");
	heading.textContent="Entered Metaverse";
	status.replaceWith(heading);
}
button.addEventListener("click",changeContent)