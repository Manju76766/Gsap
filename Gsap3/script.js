
// var string = document.querySelector("#box")

// string.addEventListener("mouseenter",function(){
//     console.log("Clicked")
// })

var si = document.querySelector("#main");
var se = document.querySelector("#box");

si.addEventListener("mousemove", function (dets) {
    // Get mouse position relative to #main
    var rect = si.getBoundingClientRect();
    var x = dets.clientX - rect.left;
    var y = dets.clientY - rect.top;

    gsap.to(se, {
        x: x,
        y: y,
        duration: 0.3,
        ease: "power2.out"
    });
});
