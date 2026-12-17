(function() {
    emailjs.init({
        publicKey: "50GvaxGiPuLPxQi8z",
    });
})();

const EMAILJS_CONTACT_TEMPLATE_ID = 'REPLACE_WITH_CONTACT_TEMPLATE_ID';

function xuLyDatLich(event) {
    event.preventDefault(); 

    const btnSubmit = document.querySelector('.btn-submit');
    if (!btnSubmit) return;

    const textGoc = btnSubmit.innerText;
    btnSubmit.innerText = "Đang gửi thông tin...";
    btnSubmit.disabled = true;

    const duLieuGuiDi = {
        khachTen: document.getElementById('khachTen').value,
        khachEmail: document.getElementById('khachEmail')?.value || "Không cung cấp",
        khachSdt: document.getElementById('khachSdt').value,
        chonMauSelect: document.getElementById('chonMauSelect').value,
        ngayLam: document.getElementById('ngayLam').value,
        gioHen: document.getElementById('gioHen').value,
        ghiChu: document.getElementById('ghiChu')?.value.trim() || "Không có ghi chú",
        from_name: document.getElementById('khachTen').value,
        from_email: document.getElementById('khachEmail')?.value || "Không cung cấp",
        reply_to: document.getElementById('khachEmail')?.value || "Không cung cấp",
        phone: document.getElementById('khachSdt').value,
        service: document.getElementById('chonMauSelect').value,
        date: document.getElementById('ngayLam').value,
        time: document.getElementById('gioHen').value,
        message: document.getElementById('ghiChu')?.value.trim() || "Không có ghi chú"
    };

    if (typeof emailjs === "undefined") {
        alert("Không tải được thư viện gửi email. Vui lòng kiểm tra kết nối mạng hoặc thử tải lại trang.");
        console.error("EmailJS chưa được tải.");
        btnSubmit.innerText = textGoc;
        btnSubmit.disabled = false;
        return;
    }

    emailjs.send("service_acizwwi", "template_0kb88hh", duLieuGuiDi)
        .then(function(response) {
            alert("Đặt lịch thành công! Tiệm sẽ liên hệ xác nhận cho " + duLieuGuiDi.khachTen + " trong 15 phút nữa nhé.");
            document.getElementById('bookingForm').reset(); 
        })
        .catch(function(error) {
            alert("Có lỗi xảy ra khi gửi lịch, bạn vui lòng thử lại hoặc gọi trực tiếp cho tiệm nhé!");
            console.error("Lỗi EmailJS:", error);
        })
        .finally(function() {
            btnSubmit.innerText = textGoc;
            btnSubmit.disabled = false;
        });
}

function xuLyGuiYeuCau(event) {
    event.preventDefault();

    const form = document.getElementById('cvContactForm');
    const btnSubmit = form.querySelector('.send-button');
    const status = form.querySelector('.form-note');
    const ten = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const tieuDe = document.getElementById('message-subject').value.trim();
    const noiDung = document.getElementById('message-content').value.trim();

    if (!ten || !email || !tieuDe || !noiDung) {
        status.textContent = 'Vui lòng điền đầy đủ các mục trước khi gửi.';
        return;
    }

    if (typeof emailjs === "undefined") {
        status.textContent = 'Không tải được dịch vụ gửi email. Vui lòng thử lại sau.';
        console.error('EmailJS chưa được tải.');
        return;
    }

    if (
        EMAILJS_CONTACT_TEMPLATE_ID === 'REPLACE_WITH_CONTACT_TEMPLATE_ID' ||
        EMAILJS_CONTACT_TEMPLATE_ID === 'template_0kb88hh'
    ) {
        status.textContent = 'Form liên hệ chưa được cấu hình mẫu email riêng. Vui lòng thử lại sau.';
        console.error('Cần cấu hình một EmailJS template riêng cho form liên hệ.');
        return;
    }

    const textGoc = btnSubmit.innerText;
    const thongTinLienHe = {
        khachTen: ten,
        khachEmail: email,
        khachSdt: 'Không cung cấp',
        chonMauSelect: 'Liên hệ từ trang CV',
        ngayLam: 'Không áp dụng',
        gioHen: 'Không áp dụng',
        ghiChu: 'Tiêu đề: ' + tieuDe + '\nNội dung: ' + noiDung,
        from_name: ten,
        from_email: email,
        reply_to: email,
        phone: 'Không cung cấp',
        service: 'Liên hệ từ trang CV: ' + tieuDe,
        date: 'Không áp dụng',
        time: 'Không áp dụng',
        message: 'Tiêu đề: ' + tieuDe + '\nNội dung: ' + noiDung
    };

    btnSubmit.disabled = true;
    btnSubmit.innerText = 'Đang gửi...';
    status.textContent = 'Đang gửi lời nhắn...';

    emailjs.send('service_acizwwi', EMAILJS_CONTACT_TEMPLATE_ID, thongTinLienHe)
        .then(function() {
            status.textContent = 'Đã gửi lời nhắn thành công. Cảm ơn bạn đã liên hệ!';
            form.reset();
        })
        .catch(function(error) {
            status.textContent = 'Gửi chưa thành công. Vui lòng thử lại hoặc gửi email trực tiếp.';
            console.error('Lỗi EmailJS:', error);
        })
        .finally(function() {
            btnSubmit.disabled = false;
            btnSubmit.innerText = textGoc;
        });
}
