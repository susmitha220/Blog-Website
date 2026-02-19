function addPost() {

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please fill all fields!");
        return;
    }

    const blogContainer = document.getElementById("blogContainer");

    const blogCard = document.createElement("div");
    blogCard.classList.add("blog-card");

    const blogTitle = document.createElement("h3");
    blogTitle.textContent = title;

    const blogContent = document.createElement("p");
    blogContent.textContent = content;

    blogCard.appendChild(blogTitle);
    blogCard.appendChild(blogContent);

    blogContainer.appendChild(blogCard);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}
