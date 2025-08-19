fetch('https://fakestoreapi.com/users')
.then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
      .then((data) => {
      console.log(data);
      let userlistsElement = document.getElementById("user-list");
      userlistsElement.innerHTML = "";
      for (let i = 0; i < data.length; i++) {
        let itemDiv = document.createElement("div");
        itemDiv.innerHTML = `
                  <h2>${data[i].id}</h2>
                  <p>E-mail: ${data[i].email}</p>
                  <p>Username: ${data[i].username}</p>
                  <p>phone: ${data[i].phone}</p>
                  <p>name: ${data[i].name}</p>
                  
              `;
        userlistsElement.appendChild(itemDiv);
      }
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
    });