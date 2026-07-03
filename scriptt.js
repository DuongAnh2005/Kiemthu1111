// Hàm xử lý ĐĂNG KÝ
function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;
    const confirmPass = document.getElementById('regConfirmPass').value;
    const role = document.getElementById('regRole').value; // Lấy thông tin user hay admin

    if (pass !== confirmPass) {
        alert("Mật khẩu xác nhận không trùng khớp!");
        return;
    }

    // Lấy danh sách tài khoản đã có hoặc tạo mảng rỗng
    let users = JSON.parse(localStorage.getItem('web_users')) || [];

    // Kiểm tra email đã tồn tại chưa
    if (users.some(u => u.email === email)) {
        alert("Email hoặc số điện thoại này đã được đăng ký!");
        return;
    }

    // Lưu tài khoản mới
    users.push({ name, email, pass, role });
    localStorage.setItem('web_users', JSON.stringify(users));

    alert("Đăng ký tài khoản " + (role === 'admin' ? 'Admin' : 'Thường') + " thành công!");
    window.location.href = "login.html";
}

// Hàm xử lý ĐĂNG NHẬP
function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;
    const selectedRole = document.getElementById('loginRole').value;

    let users = JSON.parse(localStorage.getItem('web_users')) || [];

    // Tìm tài khoản khớp email, mật khẩu và đúng vai trò đã chọn
    const validUser = users.find(u => u.email === email && u.pass === pass && u.role === selectedRole);

    if (validUser) {
        // Lưu trạng thái phiên đăng nhập hiện tại
        localStorage.setItem('currentUser', JSON.stringify(validUser));
        
        alert("Đăng nhập thành công với quyền: " + (selectedRole === 'admin' ? 'Admin' : 'User'));

        // Điều hướng thông minh dựa trên quyền (Role)
        if (selectedRole === 'admin') {
            window.location.href = "admin.html"; // Chuyển đến trang quản lý của admin
        } else {
            window.location.href = "index.html"; // Chuyển đến trang chủ bán hàng
        }
    } else {
        alert("Sai tài khoản, mật khẩu hoặc sai vai trò đăng nhập!");
    }
}