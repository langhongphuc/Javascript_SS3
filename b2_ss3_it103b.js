let numberOfPaymets = Number(prompt("Hôm nay có bao nhiêu lượt trả sách?"))
let numberOfLatePayments = 0;

for (let i = 1; i <= numberOfPaymets; i++) {
    alert("Nhập thông tin lần trả thứ " + i);

    let payerName = prompt("Tên người trả:");
    let bookName = prompt("Tên sách:");
    let dayBorrow;

    while (true) {
        dayBorrow = Number(prompt("Số ngày mượn (>= 1):"));

        if (dayBorrow >= 1) {
            break;
        } else {
            alert("Số ngày mượn không hợp lệ, vui lòng nhập lại !!!");
        }
    }

    if (dayBorrow <= 14) {
        console.log("Trả đúng hạn");
    } else if (dayBorrow >= 15 && dayBorrow <= 21) {
        console.log("Trả muộn nhẹ + Phạt nhắc nhở");
        numberOfLatePayments++;
    } else {
        console.log("Quá hạn nghiêm trọng + Cần ăn biên bản");
        numberOfLatePayments++;
    }
}

console.log("Tổng số lượt trả sách: ", numberOfPaymets);
console.log("Số lượt trả muộn: ", numberOfLatePayments);