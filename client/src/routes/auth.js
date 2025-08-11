export function isInventoryAuthenticated() {
  return localStorage.getItem('isInventoryLoggedIn') === 'true';
}

export function loginInventory(usuario) {
  localStorage.setItem('isInventoryLoggedIn', 'true');
  localStorage.setItem('usuario', usuario);
}

export function logoutInventory() {
  localStorage.removeItem('isInventoryLoggedIn');
  localStorage.removeItem('usuario');
}
