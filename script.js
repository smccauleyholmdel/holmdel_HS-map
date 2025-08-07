
const roomCoordinates = {
  // Sample: '204': { x: 100, y: 200 },
  // TODO: Inject actual (x, y) values per room for final version
};

const canvas = document.getElementById("route-canvas");
const mapImage = document.getElementById("school-map");
const ctx = canvas.getContext("2d");

mapImage.onload = () => {
  canvas.width = mapImage.width;
  canvas.height = mapImage.height;
};

const rooms = Object.keys(roomCoordinates);
const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");

function populateDropdowns() {
  rooms.forEach(room => {
    const opt1 = new Option(room, room);
    const opt2 = new Option(room, room);
    startSelect.add(opt1);
    endSelect.add(opt2);
  });
}

function findPath() {
  const start = startSelect.value;
  const end = endSelect.value;
  const accessible = document.getElementById("accessible").checked;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!roomCoordinates[start] || !roomCoordinates[end]) {
    alert("Coordinates for selected rooms not defined.");
    return;
  }

  ctx.beginPath();
  ctx.moveTo(roomCoordinates[start].x, roomCoordinates[start].y);
  ctx.lineTo(roomCoordinates[end].x, roomCoordinates[end].y);
  ctx.strokeStyle = accessible ? "green" : "blue";
  ctx.lineWidth = 4;
  ctx.stroke();
}

populateDropdowns();
