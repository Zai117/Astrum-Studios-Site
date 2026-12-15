/*By using the id tag in html, we can now edit those tags in javascript*/

//menu
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("menu-open");
        const isOpen = navbar.classList.contains("menu-open");
        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });
}

//Back To Button Scroller
const backToTopButton = document.querySelector('.back-to'); //finds the button classed 'back-to'.

if (backToTopButton) {
   const updateBackToTopVisibility = () => {
       backToTopButton.classList.toggle('visible', window.scrollY > 300); //The number '300' is how many pixels it takes for the button to appear when scrolling. So the button only appears when scrolled 300 pixels. If user hasn't scrolled more than 300 pixels, then keep button hidden.
   };

   window.addEventListener('scroll', updateBackToTopVisibility, { passive: true }); //Keeps the button updates when scrolling up and down smoothly
   updateBackToTopVisibility();

   backToTopButton.addEventListener('click', (event) => { 
       event.preventDefault();
       window.scrollTo({ top: 0, behavior: 'smooth' });
   });
}

//Sign Up Form Trasition

//Searches for the 'Sign Up' and 'Sign In' labeled id in HTML
const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("signinBtn");

//Searches for the div element in HTML that contains the Full Name and Username inputs. The div content is hidden in 'Sign In' mode so only email and password are visible.
const nameField = document.getElementById("nameField");

//Searches and gets the heading and whole form.
const formTitle = document.getElementById("formTitle");
const form = document.getElementById("form");

signinBtn.onclick = function(){ //Sets the click function for the Sign In Button First. Whenever user clicks on Sign in Button, nameField disappears.
    nameField.style.maxHeight = "0"; //When max-height is 0, the nameField content will be hidden.
    formTitle.innerHTML = "Sign In"; //When clicking on Sign In button, the title of form changes from 'Sign Up' to 'Sign In'
    signupBtn.classList.add("disable"); //Adds the class css styling 'disable' and hides the darker color only showing the lighter color of button.
    signinBtn.classList.remove("disable"); //Removes the css styling 'disable' and the colored button will apear.
}

//Sign Up Mode Turn but since the button is a 'submit' its a bit different.
signupBtn.onclick = function(event){

if (signupBtn.classList.contains("disable")) {
   event.preventDefault(); //When clicked on Sign Up mode, this stops the form from submitting and opens the nameField content first instead. 
   nameField.style.maxHeight = "300px"; //When max-height is 300px, the nameField content will be visible.
   formTitle.innerHTML = "Sign Up"; //When clicking on Sign In button, the title of form changes from 'Sign In' to 'Sign Up'
   signupBtn.classList.remove("disable"); //Removes the css styling 'disable' and the colored button will apear.
   signinBtn.classList.add("disable"); //Adds the class css styling 'disable' and hides the darker color only showing the lighter color of button.
}
};

//Validation Form

//Searches and gets the four input boxes.
const fullName = document.getElementById("name");
const username = document.getElementById("uname");
const email = document.getElementById("email");
const password = document.getElementById("password");

//Searches and gets the red Error Message elements that are under the input in HTML by the id name.
let name_error_message = document.getElementById("name_error");
let username_error_message = document.getElementById("uname_error");
let email_error_message = document.getElementById("email_error");
let password_error_message = document.getElementById("password_error");

form.addEventListener("submit", (event) => { 

    const email_check = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/; //Numerical and symbol pattern of what a valid email can include.
    //jane@cenetnnialcollege.com// 

    //condition for name
    if(fullName.value.trim() === ''){ //checks the input entered and ignores any excess spaces from the input that's not needed. 
        event.preventDefault(); //stop form from being submitted until inputs are filled and valid
        fullName.classList.toggle("input-error", name_error_message); //adds the error border from css
        name_error_message.textContent = "Name is required"; //Sends 'name is required' message to appear if left empty when clicking submit
    } else {
        name_error_message.textContent = " "; //if input is filled  and valid in then remove error message
    }
     //condition for email
     if(!email_check.test(email.value.trim())) { //checks the input entered and ignores any excess spaces from the input that's not needed. 
        event.preventDefault(); //stop form from being submitted until inputs are filled and valid
        email.classList.toggle("input-error", email_error_message); //adds the error border from css
        email_error_message.textContent = "Please enter correct email address"; //Sends error message if email is not entered correctly.
    } else {
        email_error_message.textContent = " "; //if input is filled  and valid in then remove error message
     }
    
    //condition for username
    if(username.value.trim() == '') { //checks the input entered and ignores any excess spaces from the input that's not needed. 
        event.preventDefault(); //stop form from being submitted until inputs are filled and valid
        username.classList.toggle("input-error", username_error_message); //adds the error border from css
        username_error_message.textContent = "Please create a username"; //Sends error message if username is not entered./
    } else {
        username_error_message.textContent = " "; //if input is filled  and valid in then remove error message

    }

    //condition for password
    if(password.value.trim() == '') { //checks the input entered and ignores any excess spaces from the input that's not needed. 
        event.preventDefault(); //stop form from being submitted until inputs are filled and valid
        password.classList.toggle("input-error", password_error_message); //adds the error border from css
        password_error_message.textContent = "Please create a password"; //Sends error message if password is not entered.
    } else {
        password_error_message.textContent = " "; //if input is filled  and valid in then remove error message
    }
});

//Video Film In About Section

/*const video = document.getElementById("video-play");

if(navigator.connection){
    const speed = navigator.connection.downlink;
    if(speed > 2) video.src = 'media/AdobeStock_498215239.mp4';
    else if(speed < 5) video.src = 'media/AdobeStock_498215239.mp4'
    else video.src = "media/AdobeStock_498215239.mp4";
}*/


/*selecting all the questions from js*/
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question =>{
    question.addEventListener("click", ()=>{

        //this will find the answer next to the respective question
        const answer = question.nextElementSibling;
        if(answer.style.display === "block"){
            answer.style.display = "none";
        }else{
             answer.style.display = "block";
        }

    });


});