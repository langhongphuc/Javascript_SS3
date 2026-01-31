let success = 0;
let failure = 0;

while (true) {
    let answer = prompt("Có yêu cầu gia hạn mới không? (có / không)");

    if (answer === "không") {
        break;
    }

    if (answer === "có") {
        let readerName = prompt("Tên bạn đọc:");
        let bookName = prompt("Tên sách:");
        let currentNumberOfDaysBorrowed;
        let numberOfDaysYouWantToExtend;

        while (true) {
            currentNumberOfDaysBorrowed = Number(prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1):"));

            if (currentNumberOfDaysBorrowed >= 1) {
                break;
            } else {
                alert("Số ngày không hợp lệ, xin vui lòng nhập lại !!!");
            }
        }

        while (true) {
            numberOfDaysYouWantToExtend = Number(prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1):"));

            if (numberOfDaysYouWantToExtend >= 1) {
                break;
            } else {
                alert("Số ngày không hợp lệ, xin vui lòng nhập lại !!!");
            }
        }

        let totalDay = currentNumberOfDaysBorrowed + numberOfDaysYouWantToExtend;

        if (totalDay > 60) {
            console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            failure++;
        } else if (currentNumberOfDaysBorrowed > 45) {
            console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            failure++;
        } else {
            console.log("Gia hạn thành công");
            success++;
        }
    } else {
        alert("Vui lòng trả lời có / không");
    }
}

console.log("Số lần gia hạn thành công: ", success);
console.log("Số lần gia hạn không thành công: ", failure);