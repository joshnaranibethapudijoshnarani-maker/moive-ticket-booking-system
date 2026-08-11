function selectMovie(movieName) {
    document.getElementById("movie").value = movieName;

    document.getElementById("message").textContent =
        movieName + " selected successfully!";
}

function bookTickets() {
    const movie = document.getElementById("movie").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const tickets = document.getElementById("tickets").value;

    const message = document.getElementById("message");

    if (movie === "") {
        message.textContent = "Please select a movie.";
        return;
    }

    if (date === "") {
        message.textContent = "Please select a date.";
        return;
    }

    if (time === "") {
        message.textContent = "Please select a show time.";
        return;
    }

    if (tickets < 1) {
        message.textContent = "Please select at least one ticket.";
        return;
    }

    const total = tickets * 200;

    message.textContent =
        "🎉 Booking successful! " +
        tickets +
        " ticket(s) for " +
        movie +
        " at " +
        time +
        ". Total: ₹" +
        total;
}