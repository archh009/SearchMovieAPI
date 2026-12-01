//so, im pretty sure that we are gonna be doing this via event listeners. Ill just start off with change cuz i dont wanna be fuckin rate limited.
function displayMovie(name,href){
	console.log(`${name},${href}`);
	//okay perfect! Now we simply add the movie to the div and see what happens.
	if(!href) href ={medium: "https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"};
	let myImage = document.createElement("img");
	let myContainer = document.createElement("span");
	let myText = document.createElement("span");
	myText.innerText = name;
	myText.classList.add("text");
	myImage.src = href.medium;
	myContainer.append(myImage);
	myContainer.append(myText);
	myContainer.classList.add("container");
	document.querySelector("#showList").append(myContainer);
	
}


async function getMovie(query){
	try{
		let result = await axios.get(`https://api.tvmaze.com/search/shows?q=${query}`);
		console.log(result);
		//result.data is an array, so loop through it and just print out the id and the names of all the shows:
		for(let myShow of result.data){
			let show = myShow.show;
			displayMovie(show.name,show.image);
			
		}
	}catch(e){
		console.log("COULD NOT MAKE THE REQUEST");
	}
}

document.querySelector("#input").addEventListener("input",function(){
		//clear whatever was in this div before displaying newResults
	        document.querySelector("#showList").innerText = "";
		getMovie(this.value);
})
