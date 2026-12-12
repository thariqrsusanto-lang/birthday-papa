
// OPEN LETTER

const openButton = document.getElementById("openLetter");
const letterSection = document.getElementById("letterSection");

openButton.addEventListener("click", () => {
    letterSection.classList.add("show");

    letterSection.scrollIntoView({
        behavior: "smooth"
    });
});


// PHOTO UPLOAD

const photoInput = document.getElementById("photoInput");
const chosenPhoto = document.getElementById("chosenPhoto");
const photoPrompt = document.getElementById("photoPrompt");

photoInput.addEventListener("change", () => {

    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Silakan pilih file gambar.");
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {

        chosenPhoto.src = reader.result;

        chosenPhoto.style.display = "block";

        photoPrompt.style.display = "none";

    };

    reader.readAsDataURL(file);

});
