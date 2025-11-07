const cart = [];

function addToCart(productName) {
    cart.push(productName);
    alert(productName + " добавлен(а) в корзину!");
    console.log("Текущая корзина:", cart);
}