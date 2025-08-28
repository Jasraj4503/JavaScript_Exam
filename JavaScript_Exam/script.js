let category = document.querySelector('#category');
let imageUrl = document.querySelector('#imageUrl');
let title = document.querySelector('#title');
let price = document.querySelector('#price');

document.querySelector('#formData').addEventListener('submit', (e) => {
    e.preventDefault();

    const id = Date.now();
    var productList = JSON.parse(localStorage.getItem("productList")) || [];
    const newProduct = {
        id,
        category: category.value,
        imageUrl: imageUrl.value,
        title: title.value,
        price: price.value
    };
    productList.push(newProduct);
    console.log(newProduct);
    localStorage.setItem("productList", JSON.stringify(productList));
    location.reload();
})

function show() {
    let productList = JSON.parse(localStorage.getItem("productList")) || [];
    let output = "";
    if (productList.length === 0 || productList === null) {
        var result = ""
        output += `
                    <tr>
                        <td colspan="6" class="text-center ">No Data Found</td>
                    </tr>
                    `;
        document.querySelector('#tableData').innerHTML = result;
    } else {
        productList.forEach((product) => {
            output += `
                    <tr class="fw-bold">
                        <td>${product.category}</td>
                        <td><img src=${product.imageUrl} alt="Product Image" width="200" height="100"></td>
                        <td>${product.title}</td>
                        <td>${product.price}</td>
                        <td>
                            <button class="btn btn-danger" onclick="deleteItem(${product.id})">Delete</button>
                            <button class="btn btn-warning" onclick="edit(${product.id})">Edit</button>
                        </td>
                    </tr>
            `
        });
    }
    document.querySelector('#tableData').innerHTML = output;
}
show();

function deleteItem(id) {
    if (confirm("Do you want to delete this product")) {
        let productList = JSON.parse(localStorage.getItem("productList")) || [];

        let newProductList = productList.filter((product) => {
            return product.id !== id
        });
        localStorage.setItem("productList", JSON.stringify(newProductList));
    }
    show();
}

function edit(id) {
    document.querySelector('#submit').style.display = "none";
    document.querySelector('#update').style.display = "block";

    let productList = JSON.parse(localStorage.getItem("productList")) || [];

    let singleProduct = productList.find((product) => {
        return product.id === id
    });

    category.value = singleProduct.category;
    imageUrl.value = singleProduct.imageUrl;
    title.value = singleProduct.title;
    price.value = singleProduct.price;

    document.querySelector('#update').addEventListener('click', (e) => {
        e.preventDefault();

        const newdata = {
            id,
            category: category.value,
            imageUrl: imageUrl.value,
            title: title.value,
            price: price.value
        };

        let productList = JSON.parse(localStorage.getItem('productList')) || [];

        const index = productList.findIndex((product) => {
            return product.id === id
        });

        productList[index] = newdata;
        localStorage.setItem('productList', JSON.stringify(productList));
        location.reload()
    })
}