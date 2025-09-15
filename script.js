const checkweather = async(name) =>{
    const apiid ='aca582445554bc406dded40a7211ab08';
    const apiurl =`https://api.openweathermap.org/data/2.5/weather?q=${name}&units=metric&appid=${apiid}`


    const res = await fetch(apiurl);
    const data = await res.json()

    console.log(data)

    if(data.name === undefined){
        const box = document.querySelector(".box-main")
        box.style.display = "none"
        const para =document.querySelector("#err")
        para.style.display = "block"
    }else{
        const box = document.querySelector(".box-main")
        box.style.display = "block"
        const para =document.querySelector("#err")
        para.style.display = "name"
    }
    
    const img = document.querySelector(".weather")
    if(data.weather[0].main == "clouds"){
        img.src="clouds.png"
    }else if (data.weather[0].main == "Clear"){
        img.src="clear.png"
    }else if(data.weather[0].main == "Rain"){
        img.src="rain.png"
    }else if(data.weather[0].main == "Mist"){
        img.src="mist.png"   
    }  


    document.querySelector("#country").innerHTML = data.name;

    document.querySelector("#temp").innerHTML = Math.round(data.main.temp) +"°C";

    document.querySelector("#des").innerHTML = data.weather[0].description;

    document.querySelector("#humidity").innerHTML = data.main.humidity +"%";

    document.querySelector('#wind').innerHTML = data.wind.speed = " km/hr"


    

}

document.querySelector(".inp button").addEventListener
("click",()=>{

    const location = document.querySelector(".inp input").value;
    checkweather(location) 

})