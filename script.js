function recommendCrop(){

let soil=document.getElementById("soil").value;

let season=document.getElementById("season").value;

let crops="";

if(soil==="Alluvial Soil" && season==="Kharif"){

crops="Rice, Sugarcane, Maize";

}

else if(soil==="Black Soil"){

crops="Cotton, Soybean, Sorghum";

}

else if(soil==="Red Soil"){

crops="Groundnut, Millets";

}

else if(soil==="Laterite Soil"){

crops="Tea, Coffee, Cashew";

}

else{

crops="Wheat, Vegetables";

}

document.getElementById("result").innerHTML=

"Recommended Crops: "+crops;

}