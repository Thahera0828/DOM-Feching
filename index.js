/**
 * 
 * 
 */
async function getData() {
   try {
        let res=await fetch("https://fakestoreapi.com/products")
        if(!res.ok){
            throw new Error("Something Went Wrong"); 
        }
        let data=await res.json()
        fetchData(data)
   } catch (error) {
       console.log(error.message);  
   }
}

function fetchData(data){
  let container= document.getElementById("1")
  data.forEach(obj => {
    let child= document.createElement("div")
    child.innerHTML=`
    <h3>ID : ${obj.id}</h3>
    <p> Title : ${obj.title}</p>
     <p> Category : ${obj.category}</p>
    <p> Discription : ${obj.description}</p>
    <img src=${obj.image}>
    <p> Price : ${obj.price}</p>
    ` 
    container.appendChild(child)   
  });
}
getData();