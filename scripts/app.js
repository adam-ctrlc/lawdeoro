$(document).ready(function () {
  $('a[href^="#"]').on("click", function (event) {
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;

      $("html, body").animate(
        {
          scrollTop: $(hash).offset().top,
        },
        800,
        function () {
          window.location.hash = hash;
        }
      );

      if ($(".nav-links").hasClass("active")) {
        $(".nav-links").removeClass("active");
      }
    }
  });

  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  });

  $(".hamburger").click(function () {
    $(".nav-links").toggleClass("active");
  });

  $("#contact-form").on("submit", function (e) {
    e.preventDefault();

    var name = $("#name").val();
    var email = $("#email").val();

    if (name && email) {
      var btn = $(this).find("button");
      var originalText = btn.text();

      btn.text("Sending...").prop("disabled", true);

      setTimeout(function () {
        alert(
          "Thank you, " +
            name +
            "! Your message has been sent to our legal team."
        );
        $("#contact-form")[0].reset();
        btn.text(originalText).prop("disabled", false);
      }, 1500);
    }
  });

  $(window).scroll(function () {
    $(".feature-card").each(function () {
      var bottom_of_object = $(this).offset().top + $(this).outerHeight() / 4;
      var bottom_of_window = $(window).scrollTop() + $(window).height();

      if (bottom_of_window > bottom_of_object) {
        $(this).animate({ opacity: "1", "margin-top": "0px" }, 500);
      }
    });
  });
});
