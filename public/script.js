async function loadFoods() {
  try {
    const res = await fetch("/api/foods");
    const foods = await res.json();

    const container = document.getElementById("foodList");
    container.innerHTML = "";

    foods.forEach(food => {
      const div = document.createElement("div");
      div.classList.add("food-card");

        div.innerHTML = `
        <h3>${food.name}</h3>
        <p>${food.description || ""}</p>
        <p>Danh mục: ${food.category || ""}</p>
        <p>Giá: ${food.price || 0} VNĐ</p>
        <button onclick="deleteFood('${food._id}')">Xoá</button>
        <hr>
        `;


      container.appendChild(div);
    });

  } catch (err) {
    console.error(err);
  }
}

loadFoods();
async function addFood() {
  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;
  const category = document.getElementById("category").value;

  if (!name) {
    alert("Nhập tên món trước đã!");
    return;
  }

  await fetch("/api/foods", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      description,
      category,
      price: 0
    })
  });

  
  loadFoods();
}
function login() {
  const pass = document.getElementById("adminPass").value;
  const status = document.getElementById("loginStatus");

  const ADMIN_PASSWORD = "admin123"; // đổi mật khẩu tại đây

  if (pass === ADMIN_PASSWORD) {
    document.getElementById("adminPanel").style.display = "block";
    status.textContent = "Đăng nhập thành công ✅";
    status.style.color = "green";
  } else {
    status.textContent = "Sai mật khẩu ❌";
    status.style.color = "red";
  }
}

async function deleteFood(id) {
  if (!confirm("Bạn chắc chắn muốn xoá?")) return;

  await fetch(`/api/foods/${id}`, {
    method: "DELETE"
  });

  loadFoods();
}
