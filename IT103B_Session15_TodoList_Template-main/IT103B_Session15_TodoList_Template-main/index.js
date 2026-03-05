
let tasks = [];

// ô input nhập công việc
const taskInput = document.getElementById("taskInput");

// nút thêm công việc
const addBtn = document.getElementById("addBtn");

// nơi hiển thị danh sách công việc
const taskList = document.getElementById("taskList");

// hiển thị số công việc hoàn thành
const completedCount = document.getElementById("completedCount");

// hiển thị tổng số công việc
const totalCount = document.getElementById("totalCount");

// Khi click nút "Thêm"

addBtn.onclick = addTask;


// ================================
// Khi nhấn phím Enter trong input
// ================================
taskInput.addEventListener("keypress", function (event) {

  // nếu phím nhấn là Enter
  if (event.key === "Enter") {

    // gọi hàm thêm công việc
    addTask();
  }

});


// ================================
// Hàm thêm công việc
// ================================
function addTask() {

  // lấy nội dung trong input
  // trim() để xóa khoảng trắng đầu và cuối
  const name = taskInput.value.trim();


  // ================================
  // Validate không cho nhập rỗng
  // ================================
  if (name === "") {

    alert("Không được để trống công việc");

    // focus lại input để người dùng nhập
    taskInput.focus();

    return; // dừng hàm
  }


  // ================================
  // Tạo object công việc
  // ================================
  const task = {

    // tạo id duy nhất dựa trên thời gian
    id: Date.now(),

    // tên công việc
    name: name,

    // trạng thái hoàn thành
    completed: false
  };


  // ================================
  // Thêm công việc vào mảng
  // ================================
  tasks.push(task);


  // ================================
  // Xóa nội dung input sau khi thêm
  // ================================
  taskInput.value = "";


  // focus lại input để nhập tiếp
  taskInput.focus();


  // render lại danh sách công việc
  renderTasks();

}


// ================================
// Hàm hiển thị danh sách công việc
// ================================
function renderTasks() {

  // xóa toàn bộ HTML cũ
  taskList.innerHTML = "";


  // nếu không có công việc
  if (tasks.length === 0) {

    taskList.innerHTML = "<p>Chưa có công việc</p>";

    return;
  }


  // ================================
  // duyệt từng công việc trong mảng
  // ================================
  tasks.forEach(function (task) {

    // tạo thẻ div chứa 1 công việc
    const div = document.createElement("div");

    // thêm class để CSS style
    div.className = "task-item";


    // nếu công việc hoàn thành
    if (task.completed) {

      // gạch ngang chữ
      div.style.textDecoration = "line-through";
    }


    // ================================
    // tạo nội dung HTML bên trong
    // ================================
    div.innerHTML = `

        <!-- checkbox đánh dấu hoàn thành -->
        <input type="checkbox" ${task.completed ? "checked" : ""}>

        <!-- tên công việc -->
        <span>${task.name}</span>

        <!-- nút sửa -->
        <button onclick="editTask(${task.id})">Sửa</button>

        <!-- nút xóa -->
        <button onclick="deleteTask(${task.id})">Xóa</button>
    `;


    // ================================
    // lấy checkbox vừa tạo
    // ================================
    const checkbox = div.querySelector("input");


    // khi checkbox thay đổi
    checkbox.onchange = function () {

      // gọi hàm đổi trạng thái
      toggleTask(task.id);
    };


    // thêm div công việc vào danh sách
    taskList.appendChild(div);

  });


  // cập nhật footer
  updateFooter();

}


// ================================
// Hàm đánh dấu hoàn thành
// ================================
function toggleTask(id) {

  // duyệt tất cả công việc
  tasks.forEach(function (task) {

    // nếu id trùng
    if (task.id === id) {

      // đổi trạng thái completed
      task.completed = !task.completed;
    }

  });

  // render lại
  renderTasks();

}


// ================================
// Hàm sửa công việc
// ================================
function editTask(id) {

  // tìm công việc theo id
  const task = tasks.find(function (t) {

    return t.id === id;

  });


  // hiển thị hộp nhập
  const newName = prompt("Sửa công việc:", task.name);


  // nếu người dùng bấm cancel
  if (newName === null) return;


  // validate rỗng
  if (newName.trim() === "") {

    alert("Không được để trống");

    return;
  }


  // cập nhật tên
  task.name = newName.trim();


  // render lại
  renderTasks();

}


// ================================
// Hàm xóa công việc
// ================================
function deleteTask(id) {

  // hỏi xác nhận
  const confirmDelete = confirm("Bạn có chắc muốn xóa?");


  // nếu không đồng ý
  if (!confirmDelete) return;


  // lọc mảng bỏ công việc cần xóa
  tasks = tasks.filter(function (task) {

    return task.id !== id;

  });


  // render lại danh sách
  renderTasks();

}


// ================================
// Hàm cập nhật footer
// ================================
function updateFooter() {

  // đếm số công việc hoàn thành
  const completed = tasks.filter(function (task) {

    return task.completed;

  }).length;


  // hiển thị số hoàn thành
  completedCount.textContent = completed;

  // hiển thị tổng số
  totalCount.textContent = tasks.length;
}