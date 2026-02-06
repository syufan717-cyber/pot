const list = document.getElementById("orderList");

function render() {
  list.innerHTML = "";

  orders.forEach((o, i) => {
    const div = document.createElement("div");
    div.className = "order";

    div.innerHTML = `
      <h3>${o.title}</h3>
      <p>
        金额：
        <input type="number" value="${o.price}"
          onchange="updatePrice(${i}, this.value)">
      </p>
      <button onclick="remove(${i})">删除</button>
    `;
    list.appendChild(div);
  });
}

function addOrder() {
  const title = prompt("订单名称");
  const price = prompt("固定金额");

  if (!title || !price) return;

  orders.push({
    id: Date.now(),
    title,
    price: Number(price)
  });

  render();
}

function updatePrice(index, value) {
  orders[index].price = Number(value);
}

function remove(index) {
  if (confirm("确定删除？")) {
    orders.splice(index, 1);
    render();
  }
}

render();
