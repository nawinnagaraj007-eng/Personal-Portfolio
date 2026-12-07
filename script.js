
// Display a message when the website loads
console.log("Welcome to Nawin's Portfolio!");

// Back to Top Button
const topButton = document.createElement("button");

topButton.innerText = "↑";
topButton.id = "topButton";

document.body.appendChild(topButton);

// Show button when scrolling
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

// Scroll to top when clicked
topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
