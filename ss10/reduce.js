const number = [1, 2, 3, 4, 5, 6];

let total = 0;
for (let i = 0; i < number.length; i++) {
  total += number[i];
}

console.log("total:", total);

const result = number.reduce((prev, current) => {
  return prev + current;
});

//nếu reduce ko truyền giá trị khởi tạo thì nó sẽ lấy phần tử đầu tiên làm giá trị khởi tạo

console.log("result:", result);
