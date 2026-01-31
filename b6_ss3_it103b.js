let totalFeedback = 0;
let seriousComplaint = 0;
let averageComplaints = 0;
let mildComplaint = 0;
let improve = 0;
let positiveFeedback = 0;

while (true) {
    let question = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

    if (question === "không") {
        break;
    }

    if (question === "có") {
        let readerName;

        while (true) {
            readerName = prompt("Nhập tên bạn đọc:");
            if (readerName !== "") {
                break;
            } else {
                alert("Tên bạn đọc không được để trống");
            }
        }

        let readerCard = prompt("Nhập mã thẻ bạn đọc (nếu có):");
        
        let feedBack;
        while (true) {
            feedBack = Number(prompt("Nhập loại phản hồi (nhập số): 1.(Phàn nàn / Khiếu nại) 2.(Đề xuất cải thiện) 3.(Phản hồi tích cực / Khen ngợi)"));

            if (feedBack === 1 || feedBack === 2 || feedBack === 3) {
                break;
            } else {
                alert("Loại phản hồi không đúng, vui lòng nhập lại !!!");
            }
        }

        let severityLevel;
        if (feedBack === 1) {
            while (true) {
                severityLevel = Number(prompt("Nhập mức độ nghiêm trọng (nhập số): 1.(Nhẹ) 2.(Trung bình) 3.(Nghiêm trọng)"));

                if (severityLevel === 1 || severityLevel === 2 || severityLevel === 3) {
                    break;
                } else {
                    alert("Mức độ nghiêm trọng không hợp lệ, vui lòng nhập lại !!!");
                }
            }
        }

        let contentFeedback = prompt("Nhập nội dung:");

        if (feedBack === 1 && severityLevel === 3) {
            console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
            seriousComplaint++;
        } else if (feedBack === 1 && severityLevel === 2) {
            console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
            averageComplaints++;
        } else if (feedBack === 1 && severityLevel === 1) {
            console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
            mildComplaint++;
        } else if (feedBack === 2) {
            console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
            improve++;
        } else {
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
            positiveFeedback++;
        }

        totalFeedback++;

    } else {
        alert("Vui lòng trả lời có hoặc không");
    }
}

console.log("Tổng số phản hồi/khiếu nại đã xử lý: ", totalFeedback);
console.log("Số khiếu nại nghiêm trọng (mức 3): ", seriousComplaint);
console.log("Số khiếu nại trung bình (mức 2): ", averageComplaints);
console.log("Số khiếu nại nhẹ (mức 1): ", mildComplaint);
console.log("Số đề xuất cải thiện: ", improve);
console.log("Số phản hồi tích cực: ", positiveFeedback);