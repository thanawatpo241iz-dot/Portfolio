// กำหนดข้อมูลสำหรับเอฟเฟกต์พิมพ์ตัวอักษร
const word = "Thanawat";
const typingSpeed = 150;    // ความเร็วตอนพิมพ์ตัวอักษรออก (มิลลิวินาที)
const erasingSpeed = 100;   // ความเร็วตอนลบตัวอักษรออก (มิลลิวินาที)
const delayBetween = 2000;  // พิมพ์เสร็จแล้วค้างหน้าจอไว้ 2 วินาที ค่อยเริ่มลบ

let charIndex = 0;
let isDeleting = false;

function type() {
    const typingSpan = document.getElementById("typing-text");
    if (!typingSpan) return; // ป้องกัน Error หากไม่เจอ ID บน HTML

    if (!isDeleting && charIndex < word.length) {
        // จังหวะกำลัง "พิมพ์ตัวอักษร" เพิ่มทีละตัว
        typingSpan.textContent += word.charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
        // จังหวะกำลัง "ลบตัวอักษร" ออกทีละตัว
        typingSpan.textContent = word.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(type, erasingSpeed);
    } else {
        // ทำการสลับโหมด พิมพ์ -> ลบ หรือ ลบ -> พิมพ์
        isDeleting = !isDeleting;
        setTimeout(type, isDeleting ? delayBetween : 500);
    }
}

// ระบบเริ่มทำงานอัตโนมัติเมื่อเว็บดาวน์โหลด DOM เสร็จสมบูรณ์
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(type, 1000); // ดีเลย์สั้นๆ 1 วินาทีก่อนเริ่มพิมพ์ เพื่อให้หน้านิ่งสวยงามก่อน
});