document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".nav-a");

    links.forEach(link => {
      link.addEventListener("click", function (e) {
        // إزالة "active" من كل الروابط
        links.forEach(l => l.classList.remove("active"));
        
        // إضافة "active" للرابط المضغوط
        this.classList.add("active");
      });
    });
  });