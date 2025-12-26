// import dogs from "/data.js"
// import Dog from "/Dog.js"



const dogs = [
    {
        name: "Rex",
        avatar: "images/tunde.jpg",
        age: 25,
        bio: "Art. Literature. Natural wine. Yoga.",
        hasBeenSwiped: false,
        hasBeenLiked: false
    },
    {
        name: "Bella",
        avatar: "images/bella.jpg",
        age: 43,
        bio: "Yup, that's my owner. U can meet him if you want",
        hasBeenSwiped: false,
        hasBeenLiked: false
    },
    {
        name: "Teddy",
        avatar: "images/profile-image.jpg",
        age: 30,
        bio: "How you doin?",
        hasBeenSwiped: false,
        hasBeenLiked: false
    }
]

class Dog {
    constructor (data) {
        Object.assign(this, data)
    }

    setMatchStatus(bool, boola) {
        this.hasBeenLiked = bool
        this.hasBeenSwiped = boola
    }

    getDogHtml() {
        const {name, avatar, bio, age} = this 

        return `
        <div class="feature-suggestion">
            <div class="dog-info">
                <h4> ${name}, ${age} </h4>
                <div class="dog-bio">
                    ${bio}
                </div>
            </div>
            <img class="dog-img" src="${avatar}">
            <img class= "${this.hasBeenLiked ? "like-image" : "nope-image"}" src="${this.hasBeenLiked ? "images/like-image.png" : "images/nope-image.png"}">
        </div>`
    }
}

let currentDogIndex = 0
let currentDog = new Dog(dogs[currentDogIndex])
const totalDogs = dogs.length


const render = () => {
    document.getElementById("card").innerHTML = currentDog.getDogHtml()
    console.log("Damn, here")
}
render()

let getNewDog = () => {
    
    setTimeout(()=> {
        if (currentDogIndex === dogs.length -1) {
            currentDogIndex = 0
            currentDog =  new Dog(dogs[currentDogIndex])
            
        } else {
            currentDogIndex++
            currentDog = new Dog(dogs[currentDogIndex])
            
        }
        render()
    },1500)
}


const yes = () => {
    currentDog.setMatchStatus(true)
    

    getNewDog()
}

document.getElementById("accept-btn").addEventListener("click", yes)

const nope = () => {
    currentDog.setMatchStatus(false)
    getNewDog()
}

document.getElementById("reject-btn").addEventListener("click", nope)




