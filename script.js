const tabs = document.querySelectorAll(".tab-item");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
    tab.addEventListener("click", function (e) {
        e.preventDefault();

        // Remove active from all tabs
        tabs.forEach(t => t.classList.remove("active"));

        // Add active to clicked tab
        this.classList.add("active");

        // Hide all contents
        contents.forEach(c => c.classList.remove("active"));

        // Show target content
        const target = this.getAttribute("data-target");
        document.getElementById(target).classList.add("active");
    });
});
