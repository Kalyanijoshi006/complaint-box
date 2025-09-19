document.addEventListener("DOMContentLoaded", function() {
  const complaintForm = document.getElementById("complaintForm");
  const personalBtn = document.getElementById("personalBtn");

  if (complaintForm) {
    complaintForm.addEventListener("submit", function(e) {
      e.preventDefault();

      var state = document.getElementById("state").value.trim();
      var issue = document.getElementById("issue").value;
      var urgency = document.getElementById("urgency").value;
      var place = document.getElementById("place").value;
      var details = encodeURIComponent(document.getElementById("details").value.trim());

      window.location.href = `result.html?state=${state}&issue=${issue}&urgency=${urgency}&place=${place}&details=${details}`;
    });
  }

  if (personalBtn) {
    personalBtn.addEventListener("click", function() {
      window.location.href = "personal.html";
    });
  }
});
