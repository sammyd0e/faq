// // Identifiers 
// const accordionItems = document.querySelectorAll(".acc");

// /* we get a list of "acc classes" from using the queryselectorall
//    and in the next step we want to say for each of htose items gotten, 
//    do something with them.
// */

// accordionItems.forEach((item) => {
//     // get all the necessary identity for the children of each of the "".acc" 
//     const question = item.querySelector(".question");
//     const answer = item.querySelector(".answer");
//     const open = item.querySelector(".open");
//     const close = item.querySelector(".close");
    
    
//     // Initial state: hide the answer and the 'close' icon
//     answer.style.display = "none";
//     close.style.display = "none";
    
//     // Add click event listener to each of the question section
//     question.addEventListener('click', () => {
//         // in this function we want to
//         // Run a check to know if any of the question being clicked on contains a class of active 
//         const isActive = question.classList.contains('active');

//         // Hide all answers and reset icons
//         accordionItems.forEach((otherItem) => {
//             const otherQuestion = otherItem.querySelector(".question");
//             const otherAnswer = otherItem.querySelector(".answer");
//             const otherOpen = otherItem.querySelector(".open");
//             const otherClose = otherItem.querySelector(".close");

//             otherQuestion.classList.remove('active');
//             otherAnswer.style.display = "none";
//             otherOpen.style.display = "block";
//             otherClose.style.display = "none";
//         });

//         // Toggle the clicked item's visibility
//         if (!isActive) {
//             question.classList.add('active'); // make it active state
//             answer.style.display = "block"; // display the answer 
//             open.style.display = "none"; // do not show the plus sign 
//             close.style.display = "block"; // show the negative sign
//         } else {
//             question.classList.remove('active'); // remove the active state 
//             answer.style.display = "none"; // Do not Display the answer 
//             open.style.display = "block"; // show the plus sign
//             close.style.display = "none"; // show the positive sign
//         }
//     });
// });

const accordionItems = document.querySelectorAll(".question-answer");
accordionItems.forEach((item) => {
    const question = item.querySelector(".holder-img");
    const answer = item.querySelector(".showP");
    const open = item.querySelector(".plus");
    const close = item.querySelector(".minus");

    answer.style.display = "none";
    close.style.display = "none";

    question.addEventListener('click', () => {
        const isActive = question.classList.contains('active');

        accordionItems.forEach((otherItem) => {
            const otherQuestion = otherItem.querySelector(".holder-img");
            const otherAnswer = otherItem.querySelector(".showP");
            const otherOpen = otherItem.querySelector(".plus");
            const otherClose = otherItem.querySelector(".minus");

            otherQuestion.classList.remove('active');
            otherAnswer.style.display = "none";
            otherOpen.style.display = "block";
            otherClose.style.display = "none";
        });

        if (!isActive) {
            question.classList.add('active');
            answer.style.display = "block";
            open.style.display = "none";
            close.style.display = "block";
        } else {
            question.classList.remove('active');
            answer.style.display = "none";
            open.style.display = "block";
            close.style.display = "none";
        }
    });
});


























