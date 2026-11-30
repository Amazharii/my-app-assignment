async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();
  const rooms = await getRooms();

  if (!bookings || bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet. Head to Book a Room to make one!</p>";
    return;
  }

  let html = "";

  for (const booking of bookings) {
    let roomName = booking.roomId;
    for (const room of rooms) {
      if (room.id === booking.roomId) {
        roomName = room.name;
      }
    }

    html += `
      <div class="booking-item">
        <div>
          <h3>${roomName} - ${booking.clubName}</h3>
          <p><strong>Date:</strong> ${booking.date}</p>
          <p><strong>Time:</strong> ${booking.startTime} - ${booking.endTime}</p>
          <p><strong>Purpose:</strong> ${booking.purpose}</p>
        </div>
        <button class="cancel-btn" data-id="${booking.id}">Cancel</button>
      </div>
    `;
  }

  container.innerHTML = html;

  const buttons = container.querySelectorAll(".cancel-btn");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  }
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);