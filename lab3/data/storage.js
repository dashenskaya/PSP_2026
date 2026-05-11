import { waterMeters } from './meters.js';

const STORAGE_KEY = 'lab3_water_meters_catalog';
const CART_KEY = 'lab3_water_meters_cart_items';

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

export class MeterStorage {
  static load() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return clone(waterMeters);
    }

    try {
      const parsedData = JSON.parse(savedData);
      return Array.isArray(parsedData) ? parsedData : clone(waterMeters);
    } catch (error) {
      return clone(waterMeters);
    }
  }

  static save(meters) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meters));
  }

  static reset() {
    localStorage.removeItem(STORAGE_KEY);
    return clone(waterMeters);
  }

  static getById(id) {
    const meters = MeterStorage.load();
    return meters.find((meter) => Number(meter.id) === Number(id));
  }
}


export class CartStorage {
  static load() {
    const savedCart = localStorage.getItem(CART_KEY);

    if (!savedCart) {
      return {};
    }

    try {
      const parsedCart = JSON.parse(savedCart);
      return parsedCart && typeof parsedCart === 'object' && !Array.isArray(parsedCart)
        ? parsedCart
        : {};
    } catch (error) {
      return {};
    }
  }

  static save(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  static getQuantity(id) {
    const cart = CartStorage.load();
    const quantity = Number(cart[String(id)] || 0);
    return Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
  }

  static add(id) {
    const cart = CartStorage.load();
    const key = String(id);

    cart[key] = CartStorage.getQuantity(id) + 1;
    CartStorage.save(cart);

    return cart[key];
  }

  static remove(id) {
    const cart = CartStorage.load();
    const key = String(id);
    const quantity = CartStorage.getQuantity(id);

    if (quantity <= 1) {
      delete cart[key];
    } else {
      cart[key] = quantity - 1;
    }

    CartStorage.save(cart);
    return CartStorage.getQuantity(id);
  }

  static getTotal() {
    const cart = CartStorage.load();
    const meters = MeterStorage.load();

    return Object.entries(cart).reduce((total, [id, quantity]) => {
      const meter = meters.find((item) => Number(item.id) === Number(id));
      if (!meter) {
        return total;
      }

      return total + Number(meter.price || 0) * Number(quantity || 0);
    }, 0);
  }

  static reset() {
    localStorage.removeItem(CART_KEY);
    return {};
  }
}
