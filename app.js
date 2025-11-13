let contrastToggle = false;
const scaleFactor = 1 / 20;

function moveBackground(event){
    //selects all element with class "".shape"
    const shapes = document.querySelectorAll(`.shape`);
    //sets current mouse X position
    const x = event.clientX * scaleFactor;
    //sets current mouse Y position
    const y = event.clientY * scaleFactor;

    for(let i = 0; i < shapes.length;++i){
        //check of the shapes[i] is odd by checking if remainder is !0
        const isOdd = i % 2 !==0;
        //set the value to a negative(-1) or positive(1) based on whether it is odd or even
        const boolInt = isOdd ? -1 : 1;
        //set style Translate position to X or Y based on
        // position * negative or positive to get the result of new translate transform position
        shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`;
        console.log(isOdd);
    }
}

function toggleContrast(){
    contrastToggle = !contrastToggle;
    if(contrastToggle) {
        document.body.classList += ` dark-theme`;
    }
    else{
        document.body.classList.remove(`dark-theme`);
    }
}

//you don't need to specify and parameter for this function  since when the onsubmit executes, it will automatically pass in a parameter for you
//In this case, the event parameter is automatically passed by the browser when the form is submitted. You don’t have to pass it manually inside the HTML, the browser does that for you behind the scenes.
// So when the form triggers the onsubmit event, it calls your contact() function and automatically provides the event object as an argument, which is why event.preventDefault() works.
// If you leave the parameter blank like this:
// <form class="contact__form" onsubmit="contact()">
// then the browser won’t automatically pass the event object to your function, so inside your function, event will be undefined, and event.preventDefault() will cause an error.
// That’s why you need to include it like this:
//<form class="contact__form" onsubmit="contact(event)"></form>
async function contact(event){
    //Form on default refreshes the page and so in order for us to stop that for testing purposes
    //we need to use event.preventDefault() and "event" is a parameter
    event.preventDefault();

const loading = document.querySelector(`.modal__overlay--loading`);
    const success = document.querySelector(`.modal__overlay--success`);

    console.log("preventDefault() it works");
     emailjs
        .sendForm(
            `service_bb1lmtk`, //Your Email Service ID
            `template_6o15zmo`, //Your Email Template ID
            event.target, //access or gets all the fields 

        ).then(() => {
            //throw new Error(`Error`);
           console.log("Promise from server works. Loading....");
            loading.classList.remove(`modal__overlay--visible`);
            console.log("Promise Finished after 1 second timeoutt");
            success.classList += visible;
            console.log(`Success`);

        }).catch(() => {
            console.log(`Error cannot load`);
            loading.classList.remove(`modal__overlay--visible`);
            alert(`Email service is currently unavaliable. Please contact me directly on jaypoon1111@gmail.com`);
        })

    
    const visible = ` modal__overlay--visible`;//space is added because class names are seperated by spaces

    loading.classList += visible;
        setTimeout(() => {
     
        }, 2000);
}

let isModalOpen = false;

function toggleModal(){
   
    
    if(isModalOpen){
        isModalOpen = false;
        return document.body.classList.remove(`modal--open`);
    }
     isModalOpen = true;
    document.body.classList += ` modal--open`;
}

    // try {
    //     await emailjs.sendForm(
    //         'service_bb1lmtk', // Your Email Service ID
    //         'template_6o15zmo', // Your Email Template ID
    //         event.target // Access and gets all the fields
    //     );

    //     // Handle successful email sending
    //     console.log("Email sent successfully!");
    //     alert("Email sent successfully!");
    // } catch (error) {
    //     // Handle any errors
    //     console.error("Failed to send email. Error:", error);
    //     alert("Failed to send email. Please try again later.");
    // }

    