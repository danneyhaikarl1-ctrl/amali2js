async function fetchComments() {

    const container = document.getElementById("comments-container");

    try {

    const response = await fetch(
    "https://jsonplaceholder.typicode.com/comments"
    );

    if (!response.ok) {
        throw new Error("Gagal dapat data");
    }
    
    const data = await response.json();
    console.log(data);

    displayComments(data); 

    } catch (error) {

    container.innerHTML = "Data tidak berjaya dipaparkan";
    console.error("Error:", error);
    }
}

    function displayComments(comments) {
    const container = document.getElementById("comments-container");

    container.innerHTML = "";

    comments.forEach(comment => {

        const commentCard = document.createElement("div");
        commentCard.innerHTML = `

        <h3>Komen: ${comment.id}</h3>
        <p>Nama: ${comment.name}</p>
        <p>Emel: ${comment.email}</p>
        <p>Komen: ${comment.body}</p>
 <hr>
    `;

    container.appendChild(commentCard);
    });
}
fetchComments();