let example = 20;

let x;

let my_cat;

x = 30;

console.log(example)

console.log(x)

console.log(my_cat)

my_cat = 50

console.log(my_cat)

const coding = 80

console.log(coding)

let greetings = "Hello"

let isim = 'Alice'

let space =  " "

let mario = "87"

let superb = "54"

let supermario = superb + mario

console.log(superb + mario)

console.log(mario)

console.log(example + my_cat)

let total = example + my_cat

console.log(total)

let h = greetings + space + isim

console.log(h)

mario = 30

console.log(mario)


console.log(coding)


let animals=["zebra","dolphin","giraffe"];

console.log(animals[0])//output:"zebra"

animals.push("zebra")

animals.pop()

//declaring an object

let person={
    firstName: "John",
    lastName: "Doe",
    age: 30,
    hobbies: ["Reading","Travelling"],
    adress: {
        street: "123 Main St",
        city: "anytown",
        country: "usa"
    }
};

    //Accessing properties

    console.log(person.firstName); //Output: "John"
    console.log(person.adress.city); //output: "anytown"

    //modifying properties

    for (let i =0; i < 5; i++) {
        console.log(i);
    }

    //declaring an array

    let fruits =["apple","banana","orange","mango"];

    // iterating through an array

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);

}

let t = 25;

if(t >20) {
    console.log("its a warm day");
}

let hour= 18;

if(hour < 12) {
    console.log("good morning");
} else {
    console.log("good afternoon");
}

let age= 25;

if(age >=18) {
    if (age < 21) {
        console.log("bidididi");
    } else {
        console.log(" bididid");
    }
} else {
    console.log("bididi");
}

let degree = 90;

if( degree >=85) {
    if( degree >=100) {
        console.log("çok başarili");
    } else {
        console.log("yavuzdan iyisin")
    }
} else {
    console.log("yavuzsun")
}

function e() {

    let y = "hello"

    console.log(y)
}

e();

function exampleConst() {

    const z = 30;

    z=40;

    console.log(z);

}

function greet(name) {

    console.log(`Hello,${name}!`);

}

greet(`Ayşegül`);
//outputs: Hello ayşegül

const add =function (a,b) {

    return a+b;

};

console.log(add(5,3));

//outputs: 8

let basePrice = 50;

let discount = 0.2;

let finalPrice = basePrice - (basePrice * discount)

console.log(finalPrice);

//arrow functions (ES6)

const multiply = (x,y) => x*y;

console.log(multiply(4,6));

//outputs: 24

//p5js.org

//selecting elements

let elementsByld = document.getElementById('myElement');

let elementsByClass = document.getElementsByClassName('myClass');

let elementsByTag = document.getElementsByTagName('div');

let elementsByQuery = document.querySelector('.myclass');

function changeimageSource() {

    //selecting the image element by ıd

    let myImage = document.getElementById('myImage')

    //new source for the image

    let newImageSource = `uuoıo/EŞEK2.jpg`

    //using setattribute to change the src attribute

    myImage.setAttribute(`src`, newImageSource);

    myImage.setAttribute('alt','New Image Alt Text');

}

function addItalic() {
    //selecting the paragraph element by ıd

    let myParagraph = document.getElementById('myParagraph');

    //Adding the italic class

    myParagraph.classList.add('italic');
    
    myParagraph.setAttribute('')

}


//selecting a child element by id
let childElement = document.getElementById('child');

//getting parent node of the child element
let parentElement = childElement.parentNode;

console.log(parentElement); //output:
    function createNewDiv() {
        //cerating a new div element
        let newDiv = document.createElement(`div`);

        //adding a class to the new div
        newDiv.classList.add(`newDiv`);

        //setting conetent for the new div
        newDiv.textContent =`This is a dynamicallyy created div!`;

        //Appending the new div to the body of the document
        document.body.appendChild(newDiv);
    }

    let myButton = document.getElementById('myButton');

    myButton.addEventListener('click', function(event) {
        //code to execute when the button is clicked
        console.log('Button clicked!', event);
    });
