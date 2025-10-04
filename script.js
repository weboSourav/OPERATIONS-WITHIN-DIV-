const Throttle = (func, delay) => {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last < delay) return;
    last = now;
    func.apply(this, args);
  };
};

document.querySelector("#center").addEventListener(
  "mousemove",
  Throttle((dets) => {
    const div = document.createElement("div");
    div.classList.add("imager");
    div.style.left = `${dets.clientX}px`;
    div.style.top = `${dets.clientY}px`;
    document.body.appendChild(div);

    var img = document.createElement("img");
    img.setAttribute(
      "src",
      "https://images.unsplash.com/photo-1758914476570-fb84df0e67ab?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    );
    div.appendChild(img);

    setTimeout(function () {
      div.remove();
    }, 1000);
  }, 400)
);
