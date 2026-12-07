function showMessage() {
    let color = document.getElementById("color").value.trim().toLowerCase();
    let message;

    if (color === "") {
        message = "Please enter a color.";
    } else if (color === "pink") {
        message = "Pink is sweet and playful! 🌸";
    } else if (color === "red") {
        message = "Red is bold and full of energy! 🍓";
    } else if (color === "blue") {
        message = "Blue is calm and peaceful! 🦋";
    } else if (color === "green") {
        message = "Green is fresh like nature! 🍀";
    } else if (color === "yellow") {
        message = "Yellow is bright and cheerful! 🌼";
    } else {
        message = "That is a lovely color! 💖";
    }

    document.getElementById("message").textContent = message;
    changeTheme(color.replaceAll(" ", ""));
}

function changeTheme(color) {
    let shades = {
        "--main": "black 30%",
        "--light": "white 75%",
        "--pale": "white 90%",
        "--border": "white 40%",
        "--dark": "black 55%"
    };

    for (let name in shades) {
        if (CSS.supports("color", color)) {
            let shade = "color-mix(in srgb, " + color + ", " + shades[name] + ")";
            document.documentElement.style.setProperty(name, shade);
        } else {
            document.documentElement.style.removeProperty(name);
        }
    }
}