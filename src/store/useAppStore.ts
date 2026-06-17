
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  User,
  Exhibition,
  Booth,
  Product,
  CardExchange,
  SampleRequest,
  LiveSession,
  LiveAppointment,
  Review,
  UserRole,
} from '../types';
import {
  mockUsers,
  mockExhibitions,
  mockBooths,
  mockProducts,
  mockCardExchanges,
  mockSampleRequests,
  mockLiveSessions,
  mockLiveAppointments,
  mockReviews,
} from '../mock';

interface AppState {
  currentUser: User | null;
  users: User[];
  exhibitions: Exhibition[];
  booths: Booth[];
  products: Product[];
  cardExchanges: CardExchange[];
  sampleRequests: SampleRequest[];
  liveSessions: LiveSession[];
  liveAppointments: LiveAppointment[];
  reviews: Review[];

  login: (email: string) => boolean;
  logout: () => void;
  register: (userData: Partial<User> & { role: UserRole }) => User;
  updateUser: (userId: string, data: Partial<User>) => void;

  addExhibition: (exhibition: Omit<Exhibition, 'id' | 'createdAt'>) => void;
  updateExhibition: (id: string, data: Partial<Exhibition>) => void;

  addBooth: (booth: Omit<Booth, 'id' | 'createdAt'>) => void;
  updateBooth: (id: string, data: Partial<Booth>) => void;
  incrementBoothVisit: (id: string) => void;

  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  incrementProductView: (id: string) => void;

  sendCardRequest: (fromUserId: string, toUserId: string, boothId: string, message?: string) => void;
  respondCardRequest: (id: string, status: 'accepted' | 'rejected') => void;

  addSampleRequest: (request: Omit<SampleRequest, 'id' | 'createdAt'>) => void;
  updateSampleRequest: (id: string, data: Partial<SampleRequest>) => void;

  addLiveSession: (session: Omit<LiveSession, 'id' | 'createdAt'>) => void;
  updateLiveSession: (id: string, data: Partial<LiveSession>) => void;
  toggleAppointment: (sessionId: string, userId: string) => void;

  addReview: (review: Omit<Review, 'id' | 'createdAt'>) => void;
  respondReview: (id: string, response: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      users: mockUsers,
      exhibitions: mockExhibitions,
      booths: mockBooths,
      products: mockProducts,
      cardExchanges: mockCardExchanges,
      sampleRequests: mockSampleRequests,
      liveSessions: mockLiveSessions,
      liveAppointments: mockLiveAppointments,
      reviews: mockReviews,

      login: (email: string) => {
        const user = get().users.find((u) => u.email === email);
        if (user) {
          set({ currentUser: user });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ currentUser: null });
      },

      register: (userData) => {
        const newUser: User = {
          id: `user-${Date.now()}`,
          email: userData.email || '',
          name: userData.name || '',
          role: userData.role,
          avatar: userData.avatar,
          phone: userData.phone,
          company: userData.company,
          position: userData.position,
          bio: userData.bio,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          users: [...state.users, newUser],
          currentUser: newUser,
        }));
        return newUser;
      },

      updateUser: (userId, data) => {
        set((state) => {
          const updatedUsers = state.users.map((u) =>
            u.id === userId ? { ...u, ...data } : u
          );
          const updatedCurrentUser =
            state.currentUser?.id === userId
              ? { ...state.currentUser, ...data }
              : state.currentUser;
          return { users: updatedUsers, currentUser: updatedCurrentUser };
        });
      },

      addExhibition: (exhibition) => {
        const newExhibition: Exhibition = {
          ...exhibition,
          id: `exb-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          exhibitions: [...state.exhibitions, newExhibition],
        }));
      },

      updateExhibition: (id, data) => {
        set((state) => ({
          exhibitions: state.exhibitions.map((e) =>
            e.id === id ? { ...e, ...data } : e
          ),
        }));
      },

      addBooth: (booth) => {
        const newBooth: Booth = {
          ...booth,
          id: `booth-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          booths: [...state.booths, newBooth],
        }));
      },

      updateBooth: (id, data) => {
        set((state) => ({
          booths: state.booths.map((b) =>
            b.id === id ? { ...b, ...data } : b
          ),
        }));
      },

      incrementBoothVisit: (id) => {
        set((state) => ({
          booths: state.booths.map((b) =>
            b.id === id ? { ...b, visitCount: b.visitCount + 1 } : b
          ),
        }));
      },

      addProduct: (product) => {
        const newProduct: Product = {
          ...product,
          id: `prod-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          products: [...state.products, newProduct],
        }));
      },

      updateProduct: (id, data) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      incrementProductView: (id) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, viewCount: p.viewCount + 1 } : p
          ),
        }));
      },

      sendCardRequest: (fromUserId, toUserId, boothId, message) => {
        const newExchange: CardExchange = {
          id: `ce-${Date.now()}`,
          fromUserId,
          toUserId,
          boothId,
          status: 'pending',
          message,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          cardExchanges: [...state.cardExchanges, newExchange],
        }));
      },

      respondCardRequest: (id, status) => {
        set((state) => ({
          cardExchanges: state.cardExchanges.map((c) =>
            c.id === id
              ? { ...c, status, respondedAt: new Date().toISOString() }
              : c
          ),
        }));
      },

      addSampleRequest: (request) => {
        const newRequest: SampleRequest = {
          ...request,
          id: `sr-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          sampleRequests: [...state.sampleRequests, newRequest],
        }));
      },

      updateSampleRequest: (id, data) => {
        set((state) => ({
          sampleRequests: state.sampleRequests.map((r) =>
            r.id === id ? { ...r, ...data } : r
          ),
        }));
      },

      addLiveSession: (session) => {
        const newSession: LiveSession = {
          ...session,
          id: `live-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          liveSessions: [...state.liveSessions, newSession],
        }));
      },

      updateLiveSession: (id, data) => {
        set((state) => ({
          liveSessions: state.liveSessions.map((s) =>
            s.id === id ? { ...s, ...data } : s
          ),
        }));
      },

      toggleAppointment: (sessionId, userId) => {
        set((state) => {
          const existing = state.liveAppointments.find(
            (a) => a.sessionId === sessionId && a.userId === userId
          );
          if (existing) {
            return {
              liveAppointments: state.liveAppointments.filter(
                (a) => a.id !== existing.id
              ),
              liveSessions: state.liveSessions.map((s) =>
                s.id === sessionId
                  ? { ...s, appointmentCount: s.appointmentCount - 1 }
                  : s
              ),
            };
          } else {
            const newAppointment: LiveAppointment = {
              id: `la-${Date.now()}`,
              sessionId,
              userId,
              reminded: false,
              createdAt: new Date().toISOString(),
            };
            return {
              liveAppointments: [...state.liveAppointments, newAppointment],
              liveSessions: state.liveSessions.map((s) =>
                s.id === sessionId
                  ? { ...s, appointmentCount: s.appointmentCount + 1 }
                  : s
              ),
            };
          }
        });
      },

      addReview: (review) => {
        const newReview: Review = {
          ...review,
          id: `rev-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          reviews: [...state.reviews, newReview],
        }));
      },

      respondReview: (id, response) => {
        set((state) => ({
          reviews: state.reviews.map((r) =>
            r.id === id ? { ...r, response } : r
          ),
        }));
      },
    }),
    {
      name: 'exhibition-app-storage',
    }
  )
);
