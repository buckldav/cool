const appDiv = document.getElementById("app");

let power = 1;
let oooos = 2;
let h1 = document.createElement("h1");
h1.innerText = "COOL";
h1.style.letterSpacing = "-4px";
h1.style.userSelect = "none";

const coolors = [
  { name: "Cerulean", hex: "#007BA7" },
  { name: "Fuchsia", hex: "#FF00FF" },
  { name: "Persian Indigo", hex: "#32127A" },
  { name: "Salmon", hex: "#FA8072" },
  { name: "Lime", hex: "#00FF00" },
  { name: "Turquoise", hex: "#40E0D0" },
  { name: "Coral", hex: "#FF7F50" },
  { name: "Mauve", hex: "#E0B0FF" },
  { name: "Sienna", hex: "#A0522D" },
  { name: "Gold", hex: "#FFD700" },
  { name: "Olive", hex: "#808000" },
  { name: "Lavender", hex: "#E6E6FA" },
  { name: "Slate Blue", hex: "#6A5ACD" },
  { name: "Crimson", hex: "#DC143C" },
  { name: "Amber", hex: "#FFBF00" },
  { name: "Peach", hex: "#FFE5B4" },
  { name: "Mulberry", hex: "#70193D" },
  { name: "Chestnut", hex: "#954535" },
  { name: "Teal", hex: "#008080" },
  { name: "Burgundy", hex: "#800020" },
  { name: "Sea Green", hex: "#2E8B57" },
  { name: "Rose", hex: "#FF007F" },
  { name: "Amethyst", hex: "#9966CC" },
  { name: "Khaki", hex: "#F0E68C" },
  { name: "Lavender Blush", hex: "#FFF0F5" },
  { name: "Orchid", hex: "#DA70D6" },
  { name: "Tan", hex: "#D2B48C" },
  { name: "Chartreuse", hex: "#7FFF00" },
  { name: "Wisteria", hex: "#C9A9D8" },
  { name: "Floral White", hex: "#FFFAF0" },
  { name: "Mint", hex: "#98FF98" },
  { name: "Indigo", hex: "#4B0082" },
  { name: "Spring Green", hex: "#00FF7F" },
  { name: "Navy", hex: "#000080" },
  { name: "Dandelion", hex: "#F0E130" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Chocolate", hex: "#D2691E" },
  { name: "Sky Blue", hex: "#87CEEB" },
  { name: "Ruby", hex: "#E0115F" },
  { name: "Burnt Orange", hex: "#CC5500" },
  { name: "Plum", hex: "#8E4585" },
  { name: "Electric Blue", hex: "#00FFFF" },
  { name: "Sunset Orange", hex: "#FF4500" },
  { name: "Violet", hex: "#EE82EE" },
  { name: "Sapphire", hex: "#0F52BA" },
  { name: "Slate Gray", hex: "#708090" },
  { name: "Amber", hex: "#FFBF00" },
  { name: "Lavender Grey", hex: "#C4C3D0" },
  { name: "Rich Black", hex: "#101820" },
  { name: "Eggplant", hex: "#6F4C7A" },
  { name: "Charcoal", hex: "#36454F" },
  { name: "Mustard", hex: "#FFDB58" },
  { name: "Burnt Umber", hex: "#8A4B4A" },
  { name: "Medium Violet Red", hex: "#C71585" },
  { name: "Pacific Blue", hex: "#1CA9C9" },
  { name: "Fossil", hex: "#7B6B4B" },
];

function randoCoolor() {
  const index = Math.floor(Math.random() * coolors.length);
  return coolors[index]["hex"];
}

function makeImage() {
  const el = document.createElement("img");

  el.setAttribute(
    "src",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.rawpixel.com%2Fimage_png_800%2FczNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvam9iMTQ3LXBhbS0xNy5wbmc.png&f=1&nofb=1&ipt=d7dd45a2bcebc779f26e660512ec622a292b79ac5a55d8ee127c0352b1a331e0",
  );

  el.style.display = "inline-block";
  el.style.margin = "0 auto";
  el.setAttribute("width", "40");
  el.onclick = () => {
    power += 1;
    oooos *= 2;
    // for (let i = 0; i < power; i++) makeImage();
    console.log(power);
    let ootext = "";
    for (let i = 0; i < oooos; i++) {
      ootext += `<span style='color: ${randoCoolor()}'>O</span>`;
      ootext += el.outerHTML;
    }
    h1.innerHTML = "C " + ootext + "L";
  };
  appDiv.appendChild(el);
}

let switchy = true;

appDiv.style.display = "flex";
appDiv.style.flexDirection = "row";
appDiv.style.flexWrap = "wrap";

setInterval(() => {
  const imgs = document.querySelectorAll("img");
  if (switchy) {
    imgs.forEach((img) => {
      img.setAttribute("width", "40");
    });
    h1.style.fontFamily = "sans-serif";
    h1.style.textAlign = "right";
    appDiv.style.flexDirection = "row";
  } else {
    imgs.forEach((img) => {
      img.setAttribute("width", "60");
    });
    h1.style.fontFamily = "serif";
    h1.style.textAlign = "left";
    appDiv.style.flexDirection = "row-reverse";
  }
  switchy = !switchy;
}, 1000);

appDiv.appendChild(h1);
makeImage();
