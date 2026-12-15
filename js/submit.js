//submit form-upload
const uploadArea = document.querySelector("#upload-area");
const fileInput = document.querySelector("#artwork-file");
const uploadPlaceholder = document.querySelector("#upload-placeholder");
const uploadPreview = document.querySelector("#upload-preview");
const previewImage = document.querySelector("#preview-image");
const fileName = document.querySelector("#file-name");
const removeImage = document.querySelector("#remove-image");
const uploadError = document.querySelector("#upload-error");

let previewURL = null;

//check file and preview
function displayArtwork(file) {

    uploadError.textContent = "";
    if (!file) {
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        uploadError.textContent =
            "Please upload a JPG or PNG image.";

        fileInput.value = "";
        return;
    }
    if (file.size > 10 * 1024 * 1024) {
        uploadError.textContent =
            "Your image must be smaller than 10 MB.";

        fileInput.value = "";
        return;
    }
    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }
    previewURL = URL.createObjectURL(file);
    previewImage.src = previewURL;
    fileName.textContent = file.name;
    uploadPlaceholder.hidden = true;
    uploadPreview.hidden = false;
    removeImage.focus();
}

//browse file

fileInput.addEventListener("change", function () {
    const file = fileInput.files[0];
    displayArtwork(file);
});

//upload
uploadArea.addEventListener("dragover", function (event) {
    event.preventDefault();
    uploadArea.classList.add("drag-over");

});

uploadArea.addEventListener("dragleave", function () {
    uploadArea.classList.remove("drag-over");
});

uploadArea.addEventListener("drop", function (event) {
    event.preventDefault();
    uploadArea.classList.remove("drag-over");
    const file = event.dataTransfer.files[0];
    if (file && uploadPreview.hidden) {

        const dataTransfer = new DataTransfer();

        dataTransfer.items.add(file);

        fileInput.files = dataTransfer.files;

        displayArtwork(file);

    }
});

//remove
removeImage.addEventListener("click", function () {

    fileInput.value = "";

    previewImage.removeAttribute("src");
    if (previewURL) {
        URL.revokeObjectURL(previewURL);
        previewURL = null;
    }
    fileName.textContent = "";
    uploadError.textContent = "";

    uploadPreview.hidden = true;
    uploadPlaceholder.hidden = false;

    fileInput.focus();

});

//submit
const submissionForm = document.querySelector(".submission-form");
const submissionMessage = document.querySelector("#submission-message");

submissionForm.addEventListener("submit", function (event) {
    event.preventDefault();
    submissionMessage.textContent =
        "Thank you for sharing your creativity! Your form is complete. This is a demo submission.";
});

submissionForm.addEventListener("input", function () {
    submissionMessage.textContent = "";
});