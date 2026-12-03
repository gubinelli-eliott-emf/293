/* author: Fanny Riedo 11.2024 */


// Function to check if an image loads successfully
function checkImageLoad(imageId, sectionId) {
    const img = document.getElementById(imageId);

    // If the image is already loaded but failed (naturalWidth will be 0 if it failed)
    if (!img.complete || img.naturalWidth === 0) {
        // Hide the section
        document.getElementById(sectionId).style.display = "none";
    }

    img.onerror = () => {
        // Hide the section if the image fails to load
        document.getElementById(sectionId).style.display = "none";
    };
}

// Check image
checkImageLoad("img1", "sol");
checkImageLoad("img2", "sol");

// Toggle tip visibility
const tip = document.getElementById("tip");
const tipContainer = document.getElementById("tip-container");

tip.addEventListener("click", () => {
    if (tipContainer.style.display === "none" || tipContainer.style.display === "") {
        tipContainer.style.display = "block"; // Show the container
    } else {
        tipContainer.style.display = "none"; // Hide the container
    }
});