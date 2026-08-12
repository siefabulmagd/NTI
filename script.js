let products = JSON.parse(localStorage.getItem("products")) || [];
let updateIndex = null;

let productName = document.getElementById("productName");
let productDesc = document.getElementById("productDesc");
let productColor = document.getElementById("productColor");
let productConfirm = document.getElementById("productConfirm");
let productsContainer = document.getElementById("productsContainer");

let addButton = document.getElementById("addButton");
let updateButton = document.getElementById("updateButton");

function checkInput() {
  if (productName.value.length < 3) {
    console.log("Please, name should be at least 3 characters");
    return false;
  }
  if (productDesc.value.length < 10 || productDesc.value.length > 30) {
    console.log("Please, description should be between 10 and 30 characters");
    return false;
  }
  return true;
}

function clearForm() {
  productName.value = "";
  productDesc.value = "";
  productColor.value = "";
  productConfirm.checked = false;
  updateIndex = null;
}

function displayProducts() {
  productsContainer.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    productsContainer.innerHTML += `
      <div class="product">
        <h3>${products[i].name}</h3>
        <p>${products[i].description}</p>
        <p>Color: ${products[i].color}</p>
        <p>Confirm: ${products[i].confirm}</p>
        <button onclick="deleteProduct(${i})">Delete</button>
        <button onclick="updateProduct(${i})">Update</button>
      </div>
    `;
  }
}

function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}

function updateProduct(index) {
  updateIndex = index;
  let product = products[index];

  productName.value = product.name;
  productDesc.value = product.description;
  productColor.value = product.color;
  productConfirm.checked = product.confirm;
}

//==========================
addButton.addEventListener("click", function () {
  if (checkInput()) {
    let product = {
      name: productName.value,
      description: productDesc.value,
      color: productColor.value,
      confirm: productConfirm.checked
    };
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    console.log("Product Added Successfully");
    displayProducts();
    clearForm();
  }
});

updateButton.addEventListener("click", function () {
  if (updateIndex === null) {
    console.log("No product selected to update");
    return;
  }

  if (checkInput()) {
    products[updateIndex].name = productName.value;
    products[updateIndex].description = productDesc.value;
    products[updateIndex].color = productColor.value;
    products[updateIndex].confirm = productConfirm.checked;

    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    clearForm();

    console.log("Product Updated Successfully - back to Add mode");
  }
});

displayProducts();