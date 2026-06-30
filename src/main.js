window.onload = loadBook;

let editingBookmark = null;
let display = document.getElementById('book')
let empty = document.getElementById('emptyMsg')

async function loadBook(){
    display.innerHTML = "";

    let bookmarks = await fetch('http://localhost:3000/bookmarks')
    let data = await bookmarks.json();


    if (data.length === 0) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    data.forEach(element => {
        const bookmarkDiv = document.createElement('div');
        bookmarkDiv.innerHTML = `
        <div class="bookmark flex flex-row gap-5 items-center justify-around border-b">
            <button class="edit-btn cursor-pointer">Edit</button>

            <button class="delete-btn cursor-pointer">Delete</button>

            <p>${element.title}</p>
            <p>${element.url}</p>

            <a href="${element.url}" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </a>
        </div>
        `;
        display.appendChild(bookmarkDiv)
        const editBtn = bookmarkDiv.getElementsByClassName('edit-btn')[0]
        editBtn.addEventListener('click', () => {
            edit(element);
        })

        const delBtn = bookmarkDiv.getElementsByClassName('delete-btn')[0]
        delBtn.addEventListener('click',() => {
            deleteBookmark(element);
        })    
    });

}

const addBtn = document.getElementById('bt')
addBtn.addEventListener('click',() => {
  addBook();
})

async function addBook(){
    let title = document.getElementById('title').value;
    let url = document.getElementById('url').value;

    if (title == "" || url == ""){
        alert("please enter both Title and URL !");
        return;
    }

    if (editingBookmark){
        let id = editingBookmark.id;

        await fetch(`http://localhost:3000/bookmarks/${id}`,{
            method: "PUT",
            body: JSON.stringify({
                id: id,
                title: title,
                url: url
            })
        });

        editingBookmark = null;

        document.getElementById('bt').innerText = "ADD TO BOOKMARK";

    }else{
        await fetch('http://localhost:3000/bookmarks',{
            method:"POST",
            body: JSON.stringify({
                title: title,
                url: url
            })
        })
    }

    loadBook();

    document.getElementById('title').value = "";
    document.getElementById('url').value = "";
}
function edit(element){
    document.getElementById('title').value = element.title;
    document.getElementById('url').value = element.url;
    editingBookmark = element;

    document.getElementById('bt').innerText = "UPDATE"
}

async function deleteBookmark(element){
    let id = element.id;
    await fetch(`http://localhost:3000/bookmarks/${id}`,{
        method: "delete"
    })
    
    loadBook();

}