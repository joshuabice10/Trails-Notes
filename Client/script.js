"use strict";

const trails_div = document.querySelector(".trailReviews");

function load() {
  trails_div.innerHTML = "";

  fetch("http://127.0.0.1:5000/trails").then(function (response) {
    response.json().then(function (data) {
      console.log(data);
      data.forEach((trail) => load_trails(trail));
    });
  });
}

function load_trails(trail) {
  let div = document.createElement("div");
  let h3 = document.createElement("h3");
  let p = document.createElement("p");
  let p2 = document.createElement("p");

  trails_div.append(div);
  div.append(h3);
  div.append(p);
  div.append(p2);

  h3.innerHTML = trail.name;
  p.innerHTML = trail.description;
  p2.innerHTML = trail.length;
}

function addNewTrail() {
  // get the form data
  let name = document.querySelector(".trail-input-name").value;
  let description = document.querySelector(".trail-description").value;
  let length = document.querySelector(".trail-length").value;
  let rating = document.querySelector(".trail-rating").value;

  // get it ready to send to api
  let data = "name=" + encodeURIComponent(name);
  data += "&description=" + encodeURIComponent(description);
  data += "&length=" + encodeURIComponent(length);
  data += "&rating=" + encodeURIComponent(rating);

  console.log(data);

  // sent to api
  fetch("http://127.0.0.1:5000/trails", {
    method: "POST",
    body: data,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  }).then(function (response) {
    console.log("Saved");
    load();
  });
  // display results
}

let submitBtn = document.querySelector(".trail-submit-button");
submitBtn.addEventListener("click", function () {
  addNewTrail();
});
load();
