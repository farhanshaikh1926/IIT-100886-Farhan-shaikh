const student =[{
    id : 1,
    name : "Farhan shaikh",
    email :"xxxx@gmail.com",
    course :"Mern Stack",
    marks : 65,
    city : "Miraj",
    isActive : true
},
{
    id : 2,
    name : "Farooq shaikh",
    email : "xxx@gmail.com",
    course : "Data Analysist",
    marks : 66,
    city : "Miraj",
    isActive : false

},
{
     id : 3,
    name : "Suhas shivshimpi",
    email : "xxx@gmail.com",
    course : "Gen Ai",
    marks : 80,
    city : "Jath",
    isActive : true

},
{
     id : 4,
    name : "Abulhaq sharikmaslat",
    email : "xxx@gmail.com",
    course : "Embedded",
    marks : 54,
    city : "Miraj",
    isActive : false
}

] 
// console.log(student)
// student.map((e) => ({
//     name : e.name,
//     course : e.course,
//     email : e.email
// })).forEach((e) => console.log(e))

// student.filter((e) =>e.course == "Mern Stack").forEach((e) => console.log(e))
// student.filter((e) =>e.marks >= 75).forEach((e) => console.log(e))
// console.log(student.find((e) => e.id === 3))
// student.sort((a,b)=>b.marks - a.marks).forEach((e)=>console.log(e))
student.map((e)=>e.name.toUpperCase()).forEach((e)=>console.log(e))


