var myModal = document.querySelector(".overlay");
var closeBtn = document.querySelector("#close");
var lockBody = document.querySelector('body');

window.addEventListener("load", function () {
    setTimeout(function () {
        myModal.style.display = "flex";
    }, 3000);
});

if (closeBtn){
  closeBtn.addEventListener("click", function() {
    myModal.style.display = "none";
    lockBody.classList.toggle('hide');
  });
}

// didn't do all since don't want anchors in modal affected
const anchors = document.querySelectorAll('section a');

anchors.forEach(anchors => {
    anchors.addEventListener('click', function(event) {
        event.preventDefault();
        lockBody.classList.toggle('hide');
        myModal.style.display = "flex";
    });
});


// accordion
const toggleButtons = document.querySelectorAll('.toggle-btn');

toggleButtons.forEach(toggleButtons => {
    toggleButtons.addEventListener('click', function(event) {
        event.stopPropagation();
        this.nextElementSibling.classList.toggle('expanded');
    });
});