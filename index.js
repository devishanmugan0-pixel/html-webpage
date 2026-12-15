
<!DOCTYPE html>
<html>
<head>
<title>JavaScript Magic</title>

<style>
body {
    margin: 0;
    padding: 0;
    font-family: Arial;
    text-align: center;
    color: white;
    background: linear-gradient(120deg, #240046, #7209b7, #4361ee);
    background-size: 300% 300%;
    animation: bg 8s infinite alternate;
}

@keyframes bg {
    from {background-position: 0%;}
    to {background-position: 100%;}
}

h1 {
    margin-top: 60px;
    font-size: 45px;
    animation: zoom 2s infinite alternate;
}

@keyframes zoom {
    from {transform: scale(1);}
    to {transform: scale(1.1);}
}

.box {
    background: rgba(255,255,255,0.15);
    padding: 35px;
    margin: 40px auto;
    width: 300px;
    border-radius: 20px;
    box-shadow: 0 0 20px #00ffff;
}

button {
    padding: 12px 25px;
    margin: 10px;
    border: none;
    border-radius: 20px;
    background: cyan;
    font-size: 16px;
    cursor: pointer;
    transition: 0.4s;
}

button:hover {
    transform: scale(1.1);
    box-shadow: 0 0 20px cyan;
}

#clock {
    font-size: 30px;
    color: cyan;
    font-weight: bold;
}

#message {
    font-size: 20px;
    color: yellow;
}

</style>
</head>

<body>

<h1>WELCOME TO JAVASCRIPT</h1>

<div class="box">

    <h2>⏰ Digital Clock</h2>

    <div id="clock">00:00:00</div>

    <br>

    <h2>🎨 Color Changer</h2>

    <button onclick="changeColor()">
        Change Color
    </button>

    <br>

    <h2>✨ Interactive Message</h2>

    <button onclick="showMessage()">
        Click Me
    </button>

    <p id="message"></p>

</div>

<script>

// Digital Clock
function updateClock() {
    let time = new Date();

    let hours = String(time.getHours()).padStart(2, '0');
    let minutes = String(time.getMinutes()).padStart(2, '0');
    let seconds = String(time.getSeconds()).padStart(2, '0');

    document.getElementById("clock").innerHTML =
        hours + ":" + minutes + ":" + seconds;
}

setInterval(updateClock, 1000);
updateClock();

// Background Color Changer
function changeColor() {
    let colors = [
        "#ff006e",
        "#3a0ca3",
        "#0077b6",
        "#008000",
        "#fb5607"
    ];

    let random = Math.floor(Math.random() * colors.length);

    document.body.style.background = colors[random];
}

// Interactive Message
function showMessage() {
    document.getElementById("message").innerHTML =
        "🎉 Hello! Welcome to JavaScript!";
}

</script>

</body>
</html>
