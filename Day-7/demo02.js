async function displaymessage() {
    console.log("displaying message:")
    await new Promise(resolve => setTimeout(resolve,4000))
    console.log("Displayed message")
    
}
console.log("Before Displaying :")
displaymessage()
console.log("After displaying :")