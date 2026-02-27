const products = [
  {
    id: 1,
    productName: "cam",
    price: 12000,
  },

  {
    id: 1,
    productName: "xoài",
    price: 1200,
  },
  {
    id: 1,
    productName: "quýt",
    price: 2000,
  },
  {
    id: 1,
    productName: "dưa hấu",
    price: 100,
  },
];

/**
 * Hàm định dạng tiền tệ việt nam
 * @param {*} price giá tiền cần định dạng
 * @returns giá tiền đã dịnh dạng theo format. ví dụ:10.000VND
 */
const formatCurrency = (price) => {
  return price.toLocaleString("it-IT", {
    style: "currency",
    currency: "VND",
  });
};

//1.Thao tác duyệt danh sách sản phẩm
products.forEach((product) => {
  console.log("product: ", product);
  // ID: 1- productName: Cam - price:12000
  console.log(
    `ID: ${product.id} - productName: ${product.productName} - price: ${formatCurrency(product.price)}`,
  );
});

//2.thêm phần tử vào mảng đối tượng product
const newProduct = {
  id: 4,
  productName: "Mít",
  price: 50000,
};

products.unshift(newProduct);

console.log("mảng sau khi thêm: ", products);

//3. thao tác cập nhật thông tin sản phẩm

products[0].productName = "Dưa hấu";
products[0].price = 600000;

console.log("Danh sách sản phẩn sau khi cập nhật: ", products);

//4. thao tác xóa sản phẩm khỏi mảng
products.splice(2, 1);

console.log("Danh sách sản phẩm sau khi xóa: ", products);

//5.sắp xếp các sản phẩm theo giá
const productsSorted = products.sort((a, b) => a.price - b.price);
console.log("danh sach sản phẩn sau khi sắp xếp: ", productsSorted);

console;

//6. tìm kiếm theo tên
const productFiltereds = productsSorted.filter((product) => {
  return product.productName.toLowerCase().includes(keyword.toLowerCase());
});

console.log("productFiltereds: ", productFiltereds);
