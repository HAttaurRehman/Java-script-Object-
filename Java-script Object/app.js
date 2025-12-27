//  console.log("Javascript Running Successfully")

// let studentcard = {
//     name : "Atta u Rehman" , 
//     email : attaurrehman5623@gmail.com ,
//     contact : 4734764794,
//     course : Web  ,
//     Image : dshfdsopisdoifhsd
// }

// console.log(studentcard.email)



// let obj = {
//     name: "Atta ur Rehman"
// };

// console.log(obj.name);

// let myObj = {
//     myalert : function(){
//         alert("running");
//         return
//     }
// }

// console.log(myObj.myalert());

let newObject = {
    username : "Atta ur Rehman ",
    fatherName : "Shafeen",
    course : "I am learning web development from SMIT and I have learned many things from this course.",
    CNIC : 4230165389207
}

let studentName = document.getElementById("title").innerText = "Fullname: " + newObject.username + " " + newObject.fatherName;

let myPara = document.getElementById("para").innerText = newObject.course