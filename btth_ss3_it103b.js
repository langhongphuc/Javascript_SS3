let password;
let loginCount = 0;
let loginSuccess = false;

while (loginCount < 3) {
    password = prompt("Nhập mật khẩu:");

    if (password === "admin123") {
        console.log("Đăng nhập thành công");
        loginSuccess = true;
        break;
    } else {
        loginCount++;
        alert("Sai mật khẩu! Bạn còn " + (3 - loginCount) + " lần thử.");
    }
}

if (!loginSuccess) {
    console.log("Hệ thống bị khóa");
} else {

    while (true) {
        let choice = Number(prompt("Nhập lựa chọn (nhập số): 1.(Nhập lô sách mới) 2.(Vẽ sơ đồ kệ sách) 3.(Thoát)"));

        if (choice === 1) {
            let numberOfBooks;

            while (true) {
                numberOfBooks = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
                if (numberOfBooks > 0) {
                    break;
                } else {
                    alert("Số lượng sách không hợp lệ!");
                }
            }

            let totalPrice = 0;

            for (let i = 1; i <= numberOfBooks; i++) {
                let price = Number(prompt("Nhập giá tiền cuốn sách thứ " + i + ":"));

                if (price <= 0) {
                    alert("Giá tiền không hợp lệ, bỏ qua cuốn này!");
                    continue;
                }

                totalPrice += price;
            }

            console.log("Tổng giá trị nhập kho đợt này là:", totalPrice);
        }

        else if (choice === 2) {
            for (let area = 1; area <= 3; area++) {
                for (let shelf = 1; shelf <= 5; shelf++) {

                    if (area === 2 && shelf === 3) {
                        console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
                        continue;
                    } else {
                        console.log("Khu vực " + area + " - Kệ " + shelf);
                    }
                }
            }
        }

        else if (choice === 3) {
            console.log("Hẹn gặp lại!");
            break;
        } else {
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
        }
    }
}
