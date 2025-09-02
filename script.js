const imagePreview = document.getElementById("preview");
const placeholder = document.getElementById("placeholder");
const inputBox = document.getElementById("img-file");

inputBox.addEventListener("change", function() {
    if (this.files && this.files[0]) {
        placeholder.style.display = "none";

        imagePreview.src = window.URL.createObjectURL(this.files[0]);

        imagePreview.onload = function() {
            window.URL.revokeObjectURL(this.src);
        }
    }
})