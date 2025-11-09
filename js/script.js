
let name = document.querySelector(".name")
let caption = document.querySelector(".caption")
let postbtn = document.querySelector(".postbtn")
let allpost = document.querySelector(".allpost")
let updatebtn = document.querySelector(".updatebtn")

let nameError = document.querySelector(".name-error")
let captionError = document.querySelector(".caption-error")




let arr = []
let storindex

postbtn.addEventListener("click", function () {

 // প্রথমে আগের error মুছে ফেলি
    nameError.textContent = ""
    captionError.textContent = ""

    // 🛑 Validation চেক
    if (name.value.trim() === "") {
        nameError.textContent = "Please enter a name."
        return
    }

    if (caption.value.trim() === "") {
        captionError.textContent = "Please enter a caption."
        return
    }


    
    arr.push({
        name: name.value,
        caption: caption.value,


    })
   

    allpost.innerHTML = ""
    display()
    name.value = ""
    caption.value = ""


})
updatebtn.addEventListener("click",function(){


 if (name.value.trim() === "") {
        alert("Please enter both Name and Caption before updating!")
        return
    }


    arr[storindex].name=name.value
    arr[storindex].caption=caption.value
    allpost.innerHTML=""
    display()


    name.value=""
    caption.value=""
     updatebtn.style.display="none"
         postbtn.style.display="block"
})
//  if (name === "" || caption === "") {
//         innerHTML("Please fill both Name and Caption!");
//         return;
//     }


function display() {
    arr.map(item => {
        allpost.innerHTML += ` <div class="card mt-4" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text">${item.caption}</p>
                    <button class="btn btn-primary edit">Edit</button>
                    <button class="btn btn-danger delete">Delete</button>
                </div>
            </div>`
    })


    let deletebtn = document.querySelectorAll(".delete")
    let convertdeletebtn = Array.from(deletebtn)

    convertdeletebtn.map((item, index) => {
        item.addEventListener("click", function () {
            arr.splice(index, 1)
            allpost.innerHTML = ""
            display()
        })
    })

    let editbtn = document.querySelectorAll(".edit")
    let converteditbtn = Array.from(editbtn)

    converteditbtn.map((item, index) => {
        item.addEventListener("click", function () {

         updatebtn.style.display="block"
         postbtn.style.display="none"

            name.value = arr[index].name
            caption.value = arr[index].caption
         storindex=index
         
        })
    })
}



