
const API_URL = "";
const API_KEY = ""; 


/*
async function query(data) {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return await response.json(); // <-- Hugging Face returns JSON
}
*/


document.querySelector(".prompt-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const prompt = document.querySelector(".prompt-input").value;
  const model = document.querySelectorAll(".custom.select")[0].value;
  const imageCount = parseInt(document.querySelectorAll(".custom.select")[1].value);
  const aspectRatio = document.querySelectorAll(".custom.select")[2].value;

  // Show loading
  const gallery = document.querySelector(".image-gallery");
  gallery.innerHTML = `<p style="text-align:center;font-weight:bold;">Generating...</p>`;

  try {
   
  
 
    const fakeResponse = {
      data: Array.from({ length: imageCount }, () => ({
        // random placeholder images
        b64_json: null,
        url: `https://picsum.photos/seed/${Math.random()}/${
          aspectRatio === "1/1"
            ? "512/512"
            : aspectRatio === "16/9"
            ? "1024/576"
            : "576/1024"
        }`,
      })),
    };

    showImages(fakeResponse);

    
    //  REAL API MODE (uncomment this when ready)
    
    /*
    const response = await query({
      prompt: prompt,
      model: model,
      response_format: "b64_json",
      n: imageCount,
      size:
        aspectRatio === "1/1"
          ? "512x512"
          : aspectRatio === "16/9"
          ? "1024x576"
          : "576x1024",
    });
    showImages(response);
    */
  } catch (err) {
    gallery.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});


function showImages(response) {
  const gallery = document.querySelector(".image-gallery");
  gallery.innerHTML = ""; // clear previous

  if (!response.data || response.data.length === 0) {
    gallery.innerHTML = `<p style="color:red;">No images generated</p>`;
    return;
  }

  response.data.forEach((imgData) => {
    const img = document.createElement("img");

    if (imgData.b64_json) {
      // when API is used
      img.src = "data:image/png;base64," + imgData.b64_json;
    } else if (imgData.url) {
      // when using fake test images
      img.src = imgData.url;
    }

    img.style.maxWidth = "300px";
    img.style.margin = "10px";
    gallery.appendChild(img);
  });
}



const randomPrompts = [
  "A futuristic city skyline at sunset",
  "A dragon flying over snowy mountains",
  "Cyberpunk samurai standing in neon lights",
  "An astronaut walking on Mars with Earth in the sky",
  "A magical forest with glowing mushrooms",
  "A robot painting a masterpiece in an art studio",
  "Medieval castle floating in the clouds",
  "A realistic portrait of a lion wearing a crown",
  "Underwater city full of mermaids and sea creatures",
  "A cozy cabin in the woods during snowfall",
];

const form = document.querySelector(".prompt-form");
const promptInput = document.querySelector(".prompt-input");
const promptButton = document.querySelector(".prompt-button");

promptButton.addEventListener("click", (e) => {
  e.preventDefault();
  const randomPrompt =
    randomPrompts[Math.floor(Math.random() * randomPrompts.length)];
  promptInput.value = randomPrompt;
  form.dispatchEvent(new Event("submit"));
});


const moonButton = document.querySelector(".moonbutton");
moonButton.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const icon = moonButton.querySelector("i");
  if (document.body.classList.contains("light-mode")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});


const container = document.querySelector(".controls");
container.addEventListener("mousemove", (e) => {
  const { offsetWidth: width, offsetHeight: height } = container;
  const { offsetX: x, offsetY: y } = e;
  const rotateX = (y / height - 0.1) * -10;
  const rotateY = (x / width - 0.1) * 10;
  const shadowX = (x / width - 0.1) * 20;
  const shadowY = (y / height - 0.1) * 20;

  const shadowColor = document.body.classList.contains("light-mode")
    ? "rgba(0,0,0,0.6)" 
    : "rgba(255,174,0,0.6)"; 

  container.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  container.style.boxShadow = `${-shadowX}px ${-shadowY}px 40px ${shadowColor}`;
});

container.addEventListener("mouseleave", () => {
  container.style.transform = "rotateX(0) rotateY(0)";
  container.style.boxShadow = "0 8px 25px rgba(0,0,0,0.4)";
});
