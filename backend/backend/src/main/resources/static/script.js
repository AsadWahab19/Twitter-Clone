// Get current page
const currentPage = window.location.pathname.split("/").pop();

if(currentPage === "user.html") {
  const username = sessionStorage.getItem("username");
  const userId = sessionStorage.getItem("userId");

  if(!username || !userId) {
    window.location.href = "login.html";
  } else {
    document.getElementById("user-name").innerText = username;
  }
}

function register() {
  const username = document.getElementById("reg-username").value;
  const password = document.getElementById("reg-password").value;

  fetch("http://localhost:8080/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.text())
  .then(data => document.getElementById("reg-result").innerText = data);
}

function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  fetch("http://localhost:8080/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("login-result").innerText = data;
    if(data === "Login successful") {
      // store in session
      sessionStorage.setItem("username", username);
      sessionStorage.setItem("userId", 1); // demo: always 1, can improve later
      window.location.href = "user.html";
    }
  });
}

function logout() {
  sessionStorage.clear();
  window.location.href = "login.html";
}

function postTweet() {
  const content = document.getElementById("tweet-content").value;
  const userId = sessionStorage.getItem("userId");
  if(!userId) { alert("Login first"); return; }

  fetch("http://localhost:8080/api/tweets/post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, content })
  })
  .then(res => res.text())
  .then(data => document.getElementById("tweet-result").innerText = data);
}

function loadTweets() {
  fetch("http://localhost:8080/api/tweets/all")
    .then(res => res.json())
    .then(tweets => {
      const list = document.getElementById("tweets-list");
      list.innerHTML = "";
      tweets.forEach(t => {
        const li = document.createElement("li");
        li.innerText = `User ${t.userId}: ${t.content}`;
        list.appendChild(li);
      });
    });
}
