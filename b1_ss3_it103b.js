let numberOfLoans = Number(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
let totalLoans = 0;

for (let i = 1; i <= numberOfLoans; i ++) {
    let userName = prompt("Tên người mượn:");
    let bookName = prompt("Tên sách:");
    let dayLoans = prompt("Số ngày mượn (1 đến 30):");

    if (dayLoans > 14) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log("Mượn thành công");
        totalLoans++;
    }
}

console.log("Tổng số lượt mượn: ", totalLoans);