const gallerygrid = document.querySelector(".gallery-grid");
// array of image urls 
const imagesUrls = [
"https://picsum.photos/200/300",
"https://picsum.photos/seed/picsum/200/300",
"https://picsum.photos/200/300?grayscale",
"https://picsum.photos/200/300/?blur=2",
];
const imageDescription = ["Description i", "Description i","Description i","Description i",];
 

for ( let i = 0; i < 4; i++){
    const url = imagesUrls[i];
    const desc = imageDescription[i]

 const item = document.createElement("div");
 item.className = "gallery-item";

 const img = document.createElement("img");
 img.src = url;

const p = document.createElement("p");
p.className = "image-description";
p.textContent = desc;

item.appendChild(img);
item.appendChild(p)
gallerygrid.appendChild(item);
}