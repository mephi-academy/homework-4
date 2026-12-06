// Тип способа получения
export type DeliveryMethod = "pickup" | "courier";

// Интерфейс заказа
export interface Order {
  title: string; // название товара
  price: number; // цена одной единицы (неотрицательное конечное число)
  quantity: number; // количество (число)
  delivery: DeliveryMethod; // способ получения
  urgent: boolean; // срочность
}

// Расчёт заказа: подытог, доставка, срочность, итог
export function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgentFee = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgentFee;
  return { subtotal, deliveryCost, urgentFee, total };
}

// Печать расчёта заказа
export function printOrder(order: Order): void {
  const { subtotal, deliveryCost, urgentFee, total } = calculateOrder(order);
  const line = `${order.title} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgentFee} | итого: ${total}`;
  console.log(line);
}

// --- Проверочные сценарии (базовая часть) ---
const stickers: Order = {
  title: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false,
};

const tshirt: Order = {
  title: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true,
};

// Печать в указанном порядке
printOrder(stickers);
printOrder(tshirt);
