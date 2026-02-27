let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Ban phím cơ Keychron", price: 95, category: "Phụ kien", inStock: false },
    { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];

const searchID = (id) => {
  let product = products.find (idNeedTosearch => idNeedTosearch.id === id);
  if (product) {
    console.log(product);
  } else {
    console.log("Không tìm thấy sản phẩm");
  }
};
searchID("P03");

const checkPrice = (price) => {
  let valid = products.every(priceNeedToCheck => priceNeedToCheck.price > 0);
  if (valid) {
    console.log("Dữ liệu bảng giá hợp lệ");
  } else {
    console.log("Phát hiện sản phẩm chưa cập nhật giá");
  }
};
checkPrice();

