x =document.getElementsByTagName("p")[0]
b = document.getElementsByTagName("button")[0]

count = 0

function inc(){
    x.innerText=count++
}

b.onclick = inc