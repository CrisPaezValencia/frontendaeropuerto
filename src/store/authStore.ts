import { create } from 'zustand';

type Rol = 'ADMIN' | 'PILOTO' | 'CLIENTE';

export interface AuthUser {
  usuarioId: number;
  username: string;
  rol: Rol;
  clienteId?: number;
  pilotoId?: number;
}

interface AuthState {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem('authUser') ?? 'null'),
  setUser: (user) => {
    if (user) {
      localStorage.setItem('authUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('authUser');
    }
    set({ user });
  },
}));