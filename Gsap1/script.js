// // stagger:1 //stagger is used to give delay to each element one by one
// gsap.to("#box1",{
//     x:1400,
//     rotate:360,
//     durationn:1.5,
//     backgroundColor:"yellow",
//     delay:1,
// })
// gsap.to("#box2",{
//     x:1400,
//     rotate:360,
//     durationn:1.5,
//     delay:2.5,
    

// })
// gsap.to("#box3",{
//     x:1400,
//     rotate:360,
//     scale:0.5,
//     borderRadius:"50%",
//     durationn:1.5,
//     delay:4,
   


// })
var tl = gsap.timeline()   
tl.from("h1",{
    y:-20,
    duration:1,
    delay:1,
    opacity:0,
    

})
tl.from("h2",{
    y:-20,
    duration:1,
   
    opacity:0,
    stagger:0.3
 
})
tl.from("h5",{
    y:20,
    duration:1,
    delay:0.2,
    opacity:0,
   color:"yellow"
})