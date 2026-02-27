// khai báo đối tượng
// const object_name = {
// key : value(key đại diện cho tên thuộc tính, value đại diện cho giá tị của thuộc tính)
//}

const user = {
  id: 1,
  username: "Nguyễn Văn A",
  gender: "Nam",
  email: "nva@gmail.com",
};

// Thao tác với đối tượng
//2.1 Thao tác lấy dữ liệu từ đối tượng
//cách 1:
console.log("username:", user.username);
console.log("email:", user.email);

//cách 2:
console.log("gender: ", user["gender"]);
console.log("id: ", user["id"]);

//lấy danh sách các key trong 1 đối tượng
for (const key in user) {
  //lấy ra key
  console.log(key);
  //lấy ra giá trị từng key
  console.log("value:", user[key]);
}

//lấy ra danh sách các key của user( kết quả là 1 mảng của key)
console.log("Danh sách các key: ", Object.keys(user));

//lấy ra danh sách key - value của user
console.log("Daan sách các key, value: ", Object.entries(user));

//thao tác thêm key - value vào đối tượng
user.address = "Thanh xuân Hà Nội";
user.dateOfBirth = "01/01/2011";
console.log("user sau khi thêm: ", user);

//thao tác cập nhật giá trị
user.username = "lê văn b"; //thao tác cập nhật
console.log("user sau khi cập nhật: ", user);

//thao tác xóa thông tin
delete user.gender;
console.log("user sau khi xóa key: ", user);

//lưu ý
const productName = "cam";
const productId = 10;

const product = {
  productId,
  productName,
};

console.log("product: ", product);
console.log("productName: ", product.productName);
console.log("productId: ", product.productId);

//ES6 sử dụng cú pháp destructuring để phân rã các key của object
const { id, username, email, gender } = user;
console.log("id: ", id);
console.log("userName: ", username);
console.log("email: ", email);
console.log("gender: ", gender);
