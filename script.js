function loadUsers() {
  fetch('https://randomuser.me/api/?results=6')
    .then(res => res.json())
    .then(data => {
      const userList = document.getElementById("user-list");
      userList.innerHTML = "";

      data.results.forEach(user => {
        const div = document.createElement("div");
        div.className = "user-card";
        div.innerHTML = `
          <img src="${user.picture.large}" alt="User Photo">
          <h3>${user.name.title} ${user.name.first} ${user.name.last}</h3>
          <p><b>Email:</b> ${user.email}</p>
          <p><b>ประเทศ:</b> ${user.location.country}</p>
        `;
        userList.appendChild(div);
      });
    })
    .catch(err => {
      console.log("เกิดข้อผิดพลาด:", err);
    });
}

loadUsers();
