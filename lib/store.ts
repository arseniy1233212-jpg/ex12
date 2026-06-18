"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { assetsSeed, reportsSeed, signalsSeed } from "./mock-data";
import { Asset, Report, Signal } from "./types";

type AppState = {
  isAuthed: boolean;
  theme: "dark" | "darker";
  assets: Asset[];
  signals: Signal[];
  reports: Report[];
  toast: string;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  toggleTheme: () => void;
  addAsset: (asset: Asset) => void;
  updateAsset: (asset: Asset) => void;
  deleteAsset: (id: string) => void;
  addSignal: (signal: Signal) => void;
  updateSignal: (signal: Signal) => void;
  deleteSignal: (id: string) => void;
  addReport: (report: Report) => void;
  deleteReport: (id: string) => void;
  notify: (message: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthed: false,
      theme: "dark",
      assets: assetsSeed,
      signals: signalsSeed,
      reports: reportsSeed,
      toast: "",
      login: (email, password) => {
        const ok = email.trim().length > 3 && password.trim().length >= 4;
        set({ isAuthed: ok, toast: ok ? "Добро пожаловать в NeonLedger" : "Проверьте логин и пароль" });
        return ok;
      },
      logout: () => set({ isAuthed: false, toast: "Сессия завершена" }),
      toggleTheme: () => set({ theme: get().theme === "dark" ? "darker" : "dark", toast: "Тема обновлена" }),
      addAsset: (asset) => set({ assets: [asset, ...get().assets], toast: `${asset.symbol} добавлен` }),
      updateAsset: (asset) => set({ assets: get().assets.map((item) => (item.id === asset.id ? asset : item)), toast: `${asset.symbol} обновлен` }),
      deleteAsset: (id) => set({ assets: get().assets.filter((item) => item.id !== id), toast: "Актив удален" }),
      addSignal: (signal) => set({ signals: [signal, ...get().signals], toast: "Сигнал создан" }),
      updateSignal: (signal) => set({ signals: get().signals.map((item) => (item.id === signal.id ? signal : item)), toast: "Сигнал обновлен" }),
      deleteSignal: (id) => set({ signals: get().signals.filter((item) => item.id !== id), toast: "Сигнал удален" }),
      addReport: (report) => set({ reports: [report, ...get().reports], toast: "Отчет добавлен" }),
      deleteReport: (id) => set({ reports: get().reports.filter((item) => item.id !== id), toast: "Отчет удален" }),
      notify: (message) => set({ toast: message })
    }),
    { name: "neonledger-store" }
  )
);
