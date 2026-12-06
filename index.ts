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
