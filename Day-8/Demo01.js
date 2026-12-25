function demo01(){
    //js object ...wth hardcoded values
    const p1 = {
        id : 1,
        tittle : "macbook",
        price : 100000
    }
    console.log("p1:",p1)
}
demo01()

function dem02(){
    //js object -- with values given in variable
    const p2_id = 2
    const p2_name = "iphone 19"
    const p2_price = 120000
   const p2 = {
    id : p2_id,
    tittle : p2_name,
    price : p2_price
   } 
   console.log("p2:",p2)
}
dem02()

//create js object with property shorthand
function demo03(){
    const id = 3
    const tittle = "ipad"
    const price = 90000
    const p3 = {id,tittle,price}
    console.log("p3:",p3)
}
demo03()

// function demo04(){
//     // object destructuring 
//     const {id,tittle,price} = p4
//     console.log("id:",id,"name :",tittle,"price:",price)
// }
// demo04()

function demo05(){
    //array destructuring
    const arr = [10,20,30]
    const[n1,n2,n3] = arr
    console.log(n1,n2,n3)
}
demo05()