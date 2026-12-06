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

// Валидация заказа во время выполнения
export function validateOrder(order: Order): string | null {
  const titleOk = order.title.trim().length > 0;
  if (!titleOk) {
    return "название не должно быть пустым";
  }

  const priceOk = Number.isFinite(order.price) && order.price >= 0;
  if (!priceOk) {
    return "цена должна быть неотрицательным конечным числом";
  }

  const quantityOk = Number.isInteger(order.quantity) && order.quantity > 0;
  if (!quantityOk) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

// Печать расчёта заказа
export function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error) {
    console.log(`Ошибка заказа «${order.title}»: ${error}`);
    return;
  }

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

// --- Проверочные сценарии (продвинутая часть) ---
const icon: Order = {
  title: "Значок",
  price: 150,
  quantity: 0,
  delivery: "pickup",
  urgent: false,
};

const poster: Order = {
  title: "Плакат",
  price: -100,
  quantity: 1,
  delivery: "courier",
  urgent: false,
};

// Печать в указанном порядке
printOrder(stickers);
printOrder(tshirt);
printOrder(icon);
printOrder(poster);
