// ดึง input แสดงผล
const display = document.querySelector("input#display");
const historyList = document.getElementById("history-list");

// กดปุ่มตัวเลข / เครื่องหมาย
function press(value) {
  // ถ้าเป็น =
  if (value === "=") {
    calculate();
    return;
  }

  // ถ้า display เป็น 0 ให้แทนค่าใหม่
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}

// คำนวณผลลัพธ์
function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);

    // บันทึก history
    const li = document.createElement("li");
    li.textContent = expression + " = " + result;
    historyList.appendChild(li);

    // แสดงผลลัพธ์
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}

// ล้างหน้าจอ
function clearAll() {
  display.value = "0";
}
