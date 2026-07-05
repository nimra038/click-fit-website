$(document).ready(function () {
  $.ajax({
    url: "https://api.restful-api.dev/objects",
    method: "GET",
    dataType: "json",
    success: function (data) {
      renderApiData(data);
    },
    error: function (xhr, status, error) {
      $("#api-data").html(
        '<p style="color:red;">Failed to load data: ' + error + "</p>"
      );
      console.error(error);
    },
  });
});

function renderApiData(items) {
  const $container = $("#api-data");
  $container.empty(); 

  const limited = items.slice(0, 8);

  $.each(limited, function (index, item) {
    const name = item.name || "Unnamed";
    let details = "";

    if (item.data) {
      const parts = [];
      $.each(item.data, function (key, val) {
        parts.push(key + ": " + val);
      });
      details = parts.join(" | ");
    } else {
      details = "No extra data";
    }

    const $card = $('<div class="data-card"></div>')
      .css("animation-delay", index * 0.1 + "s")
      .html("<h3>" + name + "</h3><p>" + details + "</p>");

    $container.append($card);
  });
}

$(function () {
  const $dropArea = $("#drop-area");
  const $fileInput = $("#fileInput");
  const $previewArea = $("#preview-area");

  $dropArea.on("click", function (e) {
    if (e.target === $fileInput[0]) return;
    $fileInput.trigger("click");
  });

  $fileInput.on("change", function (e) {
    handleFiles(e.target.files);
  });

  $dropArea.on("dragenter dragover", function (e) {
    e.preventDefault();
    $dropArea.addClass("dragover");
  });

  $dropArea.on("dragleave drop", function (e) {
    e.preventDefault();
    $dropArea.removeClass("dragover");
  });

  $dropArea.on("drop", function (e) {
    const files = e.originalEvent.dataTransfer.files;
    handleFiles(files);
  });

  function handleFiles(files) {
    if (!files.length) return;

    $.each(files, function (i, file) {
      if (!file.type.startsWith("image/")) return;

      const reader = new FileReader();
      reader.onload = function (e) {
        const $img = $("<img>").attr("src", e.target.result);
        $previewArea.append($img);
      };
      reader.readAsDataURL(file);

      uploadToServer(file);
    });
  }

  function uploadToServer(file) {
    const formData = new FormData();
    formData.append("image", file);

    $.ajax({
      url: "http://localhost:3000/upload",
      method: "POST",
      data: formData,
      processData: false, 
      contentType: false, 
      success: function (data) {
        console.log("Upload success:", data);
      },
      error: function (xhr, status, error) {
        console.error("Upload failed:", error);
      },
    });
  }
});